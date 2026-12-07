import assert from 'node:assert/strict';
import { test } from 'node:test';

// What a user of an older version has saved.
const saved = {
  keepWatchPinned: true,
  removeShorts: true,
  enableAdBlock: true
};
const storage = { getItem: () => JSON.stringify(saved) };
globalThis.window = { localStorage: storage };
globalThis.document = { createDocumentFragment: () => new EventTarget() };

const {
  configAddChangeListener,
  configRead,
  configReset,
  migrateStoredConfig
} = await import('../src/config.js');

test('a pinned clock turns "Show clock" on, now that it is its parent', () => {
  assert.equal(configRead('keepWatchPinned'), true);
  assert.equal(configRead('showWatch'), true);
  assert.deepEqual(migrateStoredConfig({ keepWatchPinned: false }), {
    keepWatchPinned: false
  });
});

test('reset restores every default and reports the options that changed', () => {
  /** @type {string[]} */
  const changed = [];
  for (const key of ['removeShorts', 'enableAdBlock', 'showWatch']) {
    configAddChangeListener(key, (value) => changed.push(`${key}=${value}`));
  }

  configReset();

  assert.equal(configRead('removeShorts'), false);
  assert.equal(configRead('showWatch'), false);
  assert.equal(configRead('keepWatchPinned'), false);
  // Already at its default: no change event.
  assert.deepEqual(changed.sort(), ['removeShorts=false', 'showWatch=false']);
  assert.equal(storage['ytaf-configuration'], '{}');
});
