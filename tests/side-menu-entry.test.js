import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  OPEN_SETTINGS_COMMAND,
  addSettingsEntry,
  isSettingsEntryElement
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

/** A side menu entry as the TV renders it: a button inside the renderer. */
function guideEntryButton(title) {
  const menu = { tagName: 'DIV', textContent: title, parentElement: null };
  const entry = {
    tagName: 'YTLR-GUIDE-ENTRY-RENDERER',
    textContent: ` ${title} `,
    parentElement: menu
  };
  return { tagName: 'YTLR-BUTTON', textContent: title, parentElement: entry };
}

test('knows when focus is on the settings entry', () => {
  assert.equal(
    isSettingsEntryElement(guideEntryButton('App settings'), 'App settings'),
    true
  );
});

test('other side menu entries are not the settings entry', () => {
  assert.equal(
    isSettingsEntryElement(guideEntryButton('Settings'), 'App settings'),
    false
  );
});

test('focus outside the side menu is not on the settings entry', () => {
  const tile = {
    tagName: 'YTLR-TILE-RENDERER',
    textContent: 'App settings',
    parentElement: { tagName: 'BODY', textContent: '', parentElement: null }
  };
  assert.equal(isSettingsEntryElement(tile, 'App settings'), false);
  assert.equal(isSettingsEntryElement(null, 'App settings'), false);
});
