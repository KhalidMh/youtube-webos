/**
 * "AdFree settings" in YouTube's side menu: the way into the settings for
 * remotes without a GREEN button. OK on the entry opens the panel; just
 * moving past it doesn't (see `side-menu-entry.js`).
 */

import { getResolveCommandRegistry } from './app_api';
import { addResponseFilter } from './hooks/json-parse';
import {
  OPEN_SETTINGS_COMMAND,
  SETTINGS_ENTRY_TITLE,
  addSettingsEntry,
  isSettingsEntryElement
} from './side-menu-entry.js';
import { showOptionsPanel } from './ui.js';

const OK_KEY = 13;

addResponseFilter('settings-entry', (response) => {
  if (addSettingsEntry(response, SETTINGS_ENTRY_TITLE)) {
    console.info('[settings-entry] Added to the side menu');
  }
});

/** The current OK press opened the panel: so are its other events ours. */
let swallowingOk = false;

function handleKey(evt: KeyboardEvent) {
  if (evt.keyCode !== OK_KEY && evt.charCode !== OK_KEY) return;

  if (evt.type === 'keydown' && !evt.repeat) {
    swallowingOk = isSettingsEntryElement(
      document.activeElement,
      SETTINGS_ENTRY_TITLE
    );
    if (swallowingOk) showOptionsPanel(true);
  }
  if (!swallowingOk) return;

  // Otherwise YouTube also takes OK, moving focus from the menu to the page.
  evt.preventDefault();
  evt.stopImmediatePropagation();
  if (evt.type === 'keyup') swallowingOk = false;
}

window.addEventListener('keydown', handleKey, true);
window.addEventListener('keypress', handleKey, true);
window.addEventListener('keyup', handleKey, true);

// Runs when the entry gets focus, not when it's selected: nothing to do.
(await getResolveCommandRegistry()).setHook(
  OPEN_SETTINGS_COMMAND,
  () => undefined
);
