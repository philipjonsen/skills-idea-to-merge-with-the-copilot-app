export const STORAGE_KEY = 'mona-bookmarks';
export const COUNTER_KEY = 'mona-counter';

export function normalizeUrl(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) throw new Error('Enter a URL.');

  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(withScheme);
  } catch {
    throw new Error('Enter a valid URL.');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Enter a valid HTTP or HTTPS URL.');
  }

  return parsed.href;
}

export function encodeBase62(number) {
  const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let value = Math.max(0, Math.trunc(Number(number) || 0));
  if (value === 0) return '0';

  let encoded = '';
  while (value > 0) {
    encoded = alphabet[value % 62] + encoded;
    value = Math.floor(value / 62);
  }
  return encoded;
}

export function nextSlug(counter) {
  return `mona-${encodeBase62(counter)}`;
}

export function parseStoredBookmarks(value) {
  if (typeof value !== 'string' || !value) return [];

  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  return parsed.filter((item) => (
    item !== null
    && typeof item === 'object'
    && typeof item.url === 'string'
    && item.url.length > 0
    && typeof item.slug === 'string'
    && /^mona-[0-9a-zA-Z]+$/.test(item.slug)
  ));
}

export function formatBookmark(bookmark) {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
