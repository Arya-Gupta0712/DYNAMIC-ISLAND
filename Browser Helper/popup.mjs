import {validBrowser, validClient, validToken} from "./urls.mjs";
const key = "islandPairing";
const clientKey = "islandClient";
const form = document.getElementById("pair");
const browser = document.getElementById("browser");
const token = document.getElementById("token");
const save = document.getElementById("save");
const disconnect = document.getElementById("disconnect");
const status = document.getElementById("status");
let paired = null;

function notice(text, warning = false) {
  status.textContent = text;
  status.dataset.warning = warning ? "1" : "0";
}

async function defaultBrowser() {
  try { if (await navigator.brave?.isBrave?.()) return "brave"; } catch { /* manual selector remains available */ }
  const ua = navigator.userAgent || "";
  const brands = navigator.userAgentData?.brands || [];
  if (/Edg\//i.test(ua) || brands.some(({brand}) => /Microsoft Edge/i.test(brand))) return "edge";
  return "chrome";
}

function paintStatus(state) {
  if (!paired) return;
  if (state === "ready") notice("Connected to Dynamic Island on this PC.");
  else if (state === "rejected") notice("Pairing rejected. Get a fresh code from the island.", true);
  else if (state === "waiting") notice("Waiting for Dynamic Island. Is its app running?", true);
  else notice("Connecting to the island…");
}

async function load() {
  try {
    const fields = await chrome.storage.local.get([key, "islandStatus"]);
    const prefs = fields[key];
    if (prefs && validToken(prefs.token) && validBrowser(prefs.browser)) {
      paired = prefs;
      browser.value = prefs.browser;
      disconnect.hidden = false;
      save.textContent = "Update pairing";
      token.placeholder = "Leave blank to keep current code";
      paintStatus(fields.islandStatus);
      return;
    }
    browser.value = await defaultBrowser();
    notice("Not paired.");
  } catch { notice("Could not read pairing settings.", true); }
}
function newClient() {
  return [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const code = token.value.trim() || paired?.token;
  if (!validBrowser(browser.value) || !validToken(code)) {
    notice("Paste the complete pairing code from Dynamic Island.", true);
    return;
  }
  try {
    const saved = (await chrome.storage.local.get(clientKey))[clientKey];
    const client = validClient(saved) ? saved : newClient();
    const prefs = {token: code, browser: browser.value, client};
    await chrome.storage.local.set({[clientKey]: client, [key]: prefs});
    paired = prefs;
    token.value = "";
    token.placeholder = "Leave blank to keep current code";
    disconnect.hidden = false;
    save.textContent = "Update pairing";
    notice("Connecting to the island…");
    paintStatus((await chrome.storage.local.get("islandStatus")).islandStatus);
  } catch { notice("Could not save pairing.", true); }
});

disconnect.addEventListener("click", async () => {
  try {
    await chrome.storage.local.remove([key, "islandStatus"]);
    paired = null;
    token.value = "";
    token.placeholder = "Paste the local code";
    disconnect.hidden = true;
    save.textContent = "Pair";
    notice("Disconnected.");
  } catch { notice("Could not disconnect.", true); }
});
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.islandStatus?.newValue) paintStatus(changes.islandStatus.newValue);
});
void load();
