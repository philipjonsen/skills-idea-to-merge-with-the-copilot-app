import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatBookmark,
  normalizeUrl,
  parseStoredBookmarks,
} from '../src/lib/bookmarks.js';

test('URLs with and without https normalize to the same saved value', () => {
  assert.equal(normalizeUrl('https://www.example.com'), 'https://www.example.com/');
  assert.equal(normalizeUrl('www.example.com'), 'https://www.example.com/');
  assert.equal(normalizeUrl('https://www.example.com'), normalizeUrl('www.example.com'));
});

test('stored bookmark loader recovers safely from empty, corrupted, legacy, and non-array values', () => {
  assert.deepEqual(parseStoredBookmarks(''), []);
  assert.deepEqual(parseStoredBookmarks('{bad json'), []);
  assert.deepEqual(parseStoredBookmarks(JSON.stringify({ url: 'legacy', slug: 'mona-1' })), []);
  assert.deepEqual(parseStoredBookmarks(JSON.stringify(['legacy', null, { url: 42, slug: 'bad' }])), []);
});

test('stored bookmark loader keeps only valid bookmark objects', () => {
  const stored = [
    { url: 'https://example.com/', slug: 'mona-7fk2' },
    { url: 42, slug: 'mona-2' },
  ];
  assert.deepEqual(
    parseStoredBookmarks(JSON.stringify(stored)),
    [{ url: 'https://example.com/', slug: 'mona-7fk2' }],
  );
});

test('saved bookmarks format with the exact separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});
