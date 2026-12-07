/**
 * An entry in YouTube's side menu that opens this app's settings, for remotes
 * without a GREEN button. Browser-free so it can be tested; `settings-entry.ts`
 * registers it and opens the panel.
 *
 * The side menu (guide) response lists its entries in
 * `items[n].guideSectionRenderer.items`, each a `guideEntryRenderer`. The
 * entry is added at the end of the first section, with a command of our own
 * that the ResolveCommandRegistry intercepts. Same shape as TizenTube's own
 * side menu entries (reisxd/TizenTube, mods/ui/ytUI.js).
 */

export const OPEN_SETTINGS_COMMAND = 'ytafOpenSettingsCommand';

/** @param {string} title */
export function createSettingsEntry(title) {
  return {
    guideEntryRenderer: {
      formattedTitle: { simpleText: title },
      icon: { iconType: 'SETTINGS' },
      navigationEndpoint: { [OPEN_SETTINGS_COMMAND]: {} },
      trackingParams: null
    }
  };
}

/** @param {unknown} item */
function isSettingsEntry(item) {
  const endpoint = /** @type {any} */ (item)?.guideEntryRenderer
    ?.navigationEndpoint;
  return endpoint != null && OPEN_SETTINGS_COMMAND in endpoint;
}

/**
 * Adds the settings entry to a side menu response; other responses are left
 * alone.
 * @param {any} response An InnerTube response, edited in place.
 * @param {string} title
 * @returns {boolean} Whether the entry was added.
 */
export function addSettingsEntry(response, title) {
  if (!Array.isArray(response?.items)) return false;

  const section = response.items.find((item) =>
    Array.isArray(item?.guideSectionRenderer?.items)
  )?.guideSectionRenderer;
  if (!section) return false;
  if (section.items.some(isSettingsEntry)) return false;

  section.items.push(createSettingsEntry(title));
  return true;
}
