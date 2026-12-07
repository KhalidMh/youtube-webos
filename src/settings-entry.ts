/**
 * "YouTube AdFree settings" in YouTube's side menu: the way into the settings
 * for remotes without a GREEN button.
 */

import { getResolveCommandRegistry } from './app_api';
import { addResponseFilter } from './hooks/json-parse';
import { APP_NAME } from './app-name.js';
import { OPEN_SETTINGS_COMMAND, addSettingsEntry } from './side-menu-entry.js';
import { showOptionsPanel } from './ui.js';

addResponseFilter('settings-entry', (response) => {
  if (addSettingsEntry(response, `${APP_NAME} settings`)) {
    console.info('[settings-entry] Added to the side menu');
  }
});

(await getResolveCommandRegistry()).setHook(OPEN_SETTINGS_COMMAND, () => {
  showOptionsPanel(true);
});
