import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  OPEN_SETTINGS_COMMAND,
  addSettingsEntry
} from '../src/side-menu-entry.js';

function guideResponse() {
  return {
    responseContext: {},
    items: [
      {
        guideSectionRenderer: {
          items: [
            { guideEntryRenderer: { formattedTitle: { simpleText: 'Home' } } }
          ]
        }
      },
      { guideSectionRenderer: { items: [] } }
    ]
  };
}

test('adds the settings entry at the end of the first side menu section', () => {
  const response = guideResponse();
  assert.equal(addSettingsEntry(response, 'App settings'), true);

  const [first, second] = response.items.map(
    (item) => item.guideSectionRenderer.items
  );
  assert.equal(first.length, 2);
  assert.equal(second.length, 0);

  const entry = first[1].guideEntryRenderer;
  assert.equal(entry.formattedTitle.simpleText, 'App settings');
  assert.ok(OPEN_SETTINGS_COMMAND in entry.navigationEndpoint);
});

test('adds the settings entry only once', () => {
  const response = guideResponse();
  addSettingsEntry(response, 'App settings');
  assert.equal(addSettingsEntry(response, 'App settings'), false);
  assert.equal(response.items[0].guideSectionRenderer.items.length, 2);
});

test('leaves responses without a side menu alone', () => {
  const browse = { responseContext: {}, contents: {} };
  assert.equal(addSettingsEntry(browse, 'App settings'), false);
  assert.deepEqual(browse, { responseContext: {}, contents: {} });

  const otherItems = { responseContext: {}, items: [{ foo: {} }] };
  assert.equal(addSettingsEntry(otherItems, 'App settings'), false);
});
