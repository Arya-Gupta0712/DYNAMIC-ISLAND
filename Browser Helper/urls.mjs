export function canonicalHTTP(value) {
  if (typeof value !== "string" || value.length > 8192 ||
      !/^https?:\/\//i.test(value) || /[\u0000-\u0020\u007f]/.test(value)) return null;
  try {
    const url = new URL(value);
    if (!url.hostname || url.username || url.password || !["http:", "https:"].includes(url.protocol)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function requestedURLs(payload) {
  if (!payload || !Array.isArray(payload.urls)) return [];
  const unique = new Set();
  for (const candidate of payload.urls.slice(0, 32)) {
    const url = canonicalHTTP(candidate);
    if (url !== null) unique.add(url);
  }
  return [...unique];
}

export function exactTabs(tabs, target) {
  return tabs.filter((tab) => Number.isInteger(tab.id) && !tab.incognito &&
    canonicalHTTP(tab.pendingUrl || tab.url) === target)
    .sort((a, b) => Number(!!b.active) - Number(!!a.active) ||
      (b.lastAccessed || 0) - (a.lastAccessed || 0));
}

export const validToken = (value) => typeof value === "string" && /^[a-zA-Z0-9_-]{16,128}$/.test(value);
export const validClient = (value) => typeof value === "string" && /^[a-zA-Z0-9_-]{16,64}$/.test(value);
export const validBrowser = (value) => ["brave", "chrome", "edge"].includes(value);
