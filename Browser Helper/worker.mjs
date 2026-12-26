import {exactTabs, requestedURLs, validBrowser, validClient, validToken} from "./urls.mjs";

const endpoint = "http://127.0.0.1:43829/v1/poll";
const alarmName = "island-tab-reconnect";
const preferenceName = "islandPairing";
const statusName = "islandStatus";
let active = null;
let readSerial = 0;
let lastStatus = "";

async function report(ctx, state) {
  if (active !== ctx || lastStatus === state) return;
  lastStatus = state;
  try { await chrome.storage.local.set({[statusName]: state}); } catch { /* browser shutting down */ }
}

function pause(ms, signal) {
  if (signal.aborted) return Promise.resolve();
  return new Promise((resolve) => {
    const end = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", end);
      resolve();
    };
    const timer = setTimeout(end, ms);
    signal.addEventListener("abort", end, {once: true});
  });
}

async function focusTabWindow(tab) {
  if (!Number.isInteger(tab.windowId)) return;
  try {
    const window = await chrome.windows.get(tab.windowId);
    if (window.state === "minimized") {
      await chrome.windows.update(tab.windowId, {state: "normal", focused: true});
    } else if (!window.focused) {
      await chrome.windows.update(tab.windowId, {focused: true});
    }
  } catch { /* the OS may decline foreground focus; never create a duplicate for that */ }
}

async function openOrFocus(ctx, target) {
  const signal = ctx.stopped.signal;
  const existing = exactTabs(await chrome.tabs.query({}), target);
  for (const match of existing) {
    if (signal.aborted || active !== ctx) return;
    try {
      const activated = await chrome.tabs.update(match.id, {active: true});
      if (!signal.aborted && active === ctx) await focusTabWindow(activated || match);
      return;
    } catch { /* try another matching tab if this one closed during the lookup */ }
  }
  if (signal.aborted || active !== ctx) return;
  if (existing.length && exactTabs(await chrome.tabs.query({}), target).length) return;
  if (signal.aborted || active !== ctx) return;
  try {
    const opened = await chrome.tabs.create({url: target, active: true});
    if (!signal.aborted && active === ctx) await focusTabWindow(opened);
  } catch {
    if (signal.aborted || active !== ctx) return;
    // A running background worker may have no browser window to target.
    if (exactTabs(await chrome.tabs.query({}), target).length) return;
    if (signal.aborted || active !== ctx) return;
    await chrome.windows.create({url: target, focused: true});
  }
}

async function readJSON(response) {
  let count = 0;
  let body = "";
  if (!response.body) return {};
  const input = response.body.getReader();
  const utf = new TextDecoder();
  try {
    for (;;) {
      const fragment = await input.read();
      if (fragment.done) break;
      count += fragment.value.byteLength;
      if (count > 96 * 1024) {
        await input.cancel();
        throw new Error("Oversize local response");
      }
      body += utf.decode(fragment.value, {stream: true});
    }
    body += utf.decode();
    return body ? JSON.parse(body) : {};
  } finally {
    input.releaseLock();
  }
}

async function pollOnce(ctx) {
  const stopped = ctx.stopped.signal;
  const fetchAbort = new AbortController();
  const end = () => fetchAbort.abort();
  stopped.addEventListener("abort", end, {once: true});
  const timer = setTimeout(end, 21000); // Island polls should complete within 18 seconds.
  if (stopped.aborted) end();
  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + ctx.token,
        "X-Island-Browser": ctx.browser,
        "X-Island-Client": ctx.client,
      },
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: fetchAbort.signal,
    });
    if (res.status === 401 || res.status === 403) {
      if (res.body) await res.body.cancel();
      return {state: "rejected", urls: []};
    }
    if (!res.ok) {
      if (res.body) await res.body.cancel();
      return {state: "waiting", urls: []};
    }
    const payload = res.status === 204 ? {} : await readJSON(res);
    return {state: "ready", urls: requestedURLs(payload)};
  } finally {
    clearTimeout(timer);
    stopped.removeEventListener("abort", end);
  }
}

async function run(ctx) {
  const signal = ctx.stopped.signal;
  let wait = 350;
  while (!signal.aborted && active === ctx) {
    try {
      const {state, urls} = await pollOnce(ctx);
      if (signal.aborted || active !== ctx) break;
      await report(ctx, state);
      if (state === "ready") {
        wait = 350;
        for (const target of urls) {
          if (signal.aborted || active !== ctx) break;
          try { await openOrFocus(ctx, target); } catch { /* never retry a navigation blindly */ }
        }
        // Prevent a tight loop if an unqueued response arrives immediately.
        await pause(urls.length ? 70 : 160, signal);
      } else {
        await pause(state === "rejected" ? 6000 : wait, signal);
        wait = Math.min(5500, wait * 1.8);
      }
    } catch {
      if (signal.aborted || active !== ctx) break;
      await report(ctx, "waiting");
      await pause(wait, signal);
      wait = Math.min(5500, wait * 1.8);
    }
  }
}

async function kick() {
  const serial = ++readSerial;
  let prefs;
  try {
    prefs = (await chrome.storage.local.get(preferenceName))[preferenceName];
  } catch { return; }
  if (serial !== readSerial) return;
  if (!prefs || !validToken(prefs.token) || !validBrowser(prefs.browser) || !validClient(prefs.client)) {
    if (active) {
      active.stopped.abort();
      active = null;
      lastStatus = "";
    }
    return;
  }
  if (active && active.token === prefs.token && active.browser === prefs.browser && active.client === prefs.client) return;
  if (active) active.stopped.abort();
  const ctx = {browser: prefs.browser, token: prefs.token, client: prefs.client, stopped: new AbortController()};
  active = ctx;
  lastStatus = "";
  void report(ctx, "connecting");
  void run(ctx);
}

async function ensureAlarm() {
  try {
    if (!await chrome.alarms.get(alarmName)) {
      await chrome.alarms.create(alarmName, {periodInMinutes: 1});
    }
  } catch { /* background poll still reconnects while the worker runs */ }
}
function wake() { void ensureAlarm(); void kick(); }
chrome.runtime.onInstalled.addListener(wake);
chrome.runtime.onStartup.addListener(wake);
chrome.alarms.onAlarm.addListener(({name}) => { if (name === alarmName) void kick(); });
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && Object.hasOwn(changes, preferenceName)) void kick();
});
if (chrome.storage.local.setAccessLevel) {
  chrome.storage.local.setAccessLevel({accessLevel: "TRUSTED_CONTEXTS"}).catch(() => {});
}
wake();
