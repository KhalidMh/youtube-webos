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
 *
 * YouTube runs an entry's command as soon as the entry gets focus (the page
 * behind the menu changes while moving through it), and OK only moves focus
 * into that page. So the command does nothing, and OK while the entry has
 * focus opens the panel (`isSettingsEntryElement`).
 */

export const OPEN_SETTINGS_COMMAND = 'ytafOpenSettingsCommand';

/**
 * The entry's title. The side menu cuts titles at about 20 characters:
 * "YouTube AdFree settings" showed as "YouTube AdFree settin…".
 */
export const SETTINGS_ENTRY_TITLE = 'AdFree settings';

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

/**
 * @typedef {object} ElementLike
 * @property {string} tagName
 * @property {string | null} textContent
 * @property {ElementLike | null} parentElement
 */

/**
 * Whether the focused element is the settings entry: the side menu focuses
 * the entry's button, inside a `ytlr-guide-entry-renderer`.
 * @param {ElementLike | null} element `document.activeElement`.
 * @param {string} title
 */
export function isSettingsEntryElement(element, title) {
  for (let el = element; el; el = el.parentElement) {
    if (el.tagName === 'YTLR-GUIDE-ENTRY-RENDERER') {
      return (el.textContent ?? '').trim() === title;
    }
  }
  return false;
}
