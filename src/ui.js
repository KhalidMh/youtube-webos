/*global __YTAF_VERSION__*/
import './spatial-navigation-polyfill.js';
import { APP_NAME } from './app-name.js';
import {
  configAddChangeListener,
  configRead,
  configReset,
  CONFIG_SECTIONS,
  configWrite
} from './config.js';
import { showNotification } from './notifications';
import { onColorKey } from './remote-keys';
import { SETTINGS_ENTRY_TITLE } from './side-menu-entry.js';
import { onUpdateStatus } from './update-check';
import './ui.css';

// We handle key events ourselves.
window.__spatialNavigation__.keyMode = 'NONE';

const ARROW_KEY_CODE = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' };

/** @type {Record<import('./config.js').OptionEffect, string>} */
const EFFECT_TEXT = {
  page: 'Applies to what you open next.',
  video: 'Applies from the next video.',
  restart: 'Applies the next time the app starts.'
};

/** The "More" tab's list of remote buttons. */
const REMOTE_SHORTCUTS = [
  { key: 'GREEN', text: 'Open or close these settings' },
  { key: 'BLUE', text: 'Audio only: hide the video, keep the sound' },
  {
    key: 'OK',
    text: 'Press the Skip button, with "Ask before skipping" on (SponsorBlock tab)'
  }
];

/** Set once the panel has been opened: the startup hint stops then. */
const OPENED_KEY = 'ytaf-settings-opened';

/**
 * One option row: label and hint on the left, a switch on the right.
 *
 * The checkbox stays the focusable element (the panel moves focus between
 * inputs), visually hidden behind the drawn switch. Old webOS has no
 * `:focus-within`, so the row gets a class while its checkbox has focus.
 * @param {import('./config.js').ConfigOption} option
 */
function createConfigCheckbox(option) {
  const elmInput = document.createElement('input');
  elmInput.type = 'checkbox';
  elmInput.className = 'ytaf-ui-option-input';
  elmInput.checked = configRead(option.key);

  elmInput.addEventListener('change', () => {
    configWrite(option.key, elmInput.checked);
  });

  configAddChangeListener(option.key, (checked) => {
    elmInput.checked = checked;
  });

  const elmLabel = document.createElement('label');
  elmLabel.className = 'ytaf-ui-option';
  elmLabel.appendChild(elmInput);

  const elmText = document.createElement('span');
  elmText.className = 'ytaf-ui-option-text';

  const elmTitle = document.createElement('span');
  elmTitle.className = 'ytaf-ui-option-title';
  elmTitle.textContent = option.desc;
  elmText.appendChild(elmTitle);

  const elmHint = document.createElement('span');
  elmHint.className = 'ytaf-ui-option-hint';
  elmHint.textContent = option.hint;
  elmText.appendChild(elmHint);

  if (option.effect) {
    const elmEffect = document.createElement('span');
    elmEffect.className = 'ytaf-ui-option-effect';
    elmEffect.textContent = EFFECT_TEXT[option.effect];
    elmText.appendChild(elmEffect);
  }

  elmLabel.appendChild(elmText);

  const elmSwitch = document.createElement('span');
  elmSwitch.className = 'ytaf-ui-switch';
  elmLabel.appendChild(elmSwitch);

  elmInput.addEventListener('focus', () => {
    elmLabel.classList.add('ytaf-ui-option-focused');
  });
  elmInput.addEventListener('blur', () => {
    elmLabel.classList.remove('ytaf-ui-option-focused');
  });

  return elmLabel;
}

/** Focus styling for a row whose control isn't a checkbox. */
function markFocusedRow(/** @type {HTMLElement} */ row, control) {
  control.addEventListener('focus', () => {
    row.classList.add('ytaf-ui-option-focused');
  });
  control.addEventListener('blur', () => {
    row.classList.remove('ytaf-ui-option-focused');
  });
}

/**
 * "Reset all settings". Asks for a second OK first: one stray press shouldn't
 * undo everything.
 */
function createResetRow() {
  const elmRow = document.createElement('div');
  elmRow.className = 'ytaf-ui-option ytaf-ui-action-row';

  const elmText = document.createElement('span');
  elmText.className = 'ytaf-ui-option-text';
  const elmTitle = document.createElement('span');
  elmTitle.className = 'ytaf-ui-option-title';
  elmTitle.textContent = 'Reset all settings';
  const elmHint = document.createElement('span');
  elmHint.className = 'ytaf-ui-option-hint';
  elmText.appendChild(elmTitle);
  elmText.appendChild(elmHint);
  elmRow.appendChild(elmText);

  const elmButton = document.createElement('button');
  elmButton.className = 'ytaf-ui-action';
  elmRow.appendChild(elmButton);
  markFocusedRow(elmRow, elmButton);

  let armed = false;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let disarmTimer;
  const setArmed = (/** @type {boolean} */ value) => {
    armed = value;
    clearTimeout(disarmTimer);
    elmButton.textContent = armed ? 'Press OK again' : 'Reset';
    elmHint.textContent = armed
      ? 'Every option goes back to its default.'
      : 'Turns every option back to its default.';
    elmRow.classList.toggle('ytaf-ui-action-armed', armed);
    if (armed) disarmTimer = setTimeout(() => setArmed(false), 4000);
  };
  setArmed(false);

  elmButton.addEventListener('click', () => {
    if (!armed) {
      setArmed(true);
      return;
    }
    setArmed(false);
    configReset();
    showNotification('All settings are back to their defaults', 3000, 'blue');
  });
  elmButton.addEventListener('blur', () => setArmed(false));

  return elmRow;
}

/** The remote's buttons, for the "More" tab. Nothing here takes focus. */
function createShortcutList() {
  const elmList = document.createElement('div');
  elmList.className = 'ytaf-ui-shortcuts';

  const elmHeading = document.createElement('div');
  elmHeading.className = 'ytaf-ui-subheading';
  elmHeading.textContent = 'Remote buttons';
  elmList.appendChild(elmHeading);

  for (const shortcut of REMOTE_SHORTCUTS) {
    const elmRow = document.createElement('div');
    elmRow.className = 'ytaf-ui-shortcut';
    const elmKey = document.createElement('span');
    elmKey.className = `ytaf-ui-key ytaf-ui-key-${shortcut.key.toLowerCase()}`;
    elmKey.textContent = shortcut.key;
    elmRow.appendChild(elmKey);
    elmRow.appendChild(document.createTextNode(shortcut.text));
    elmList.appendChild(elmRow);
  }

  const elmNote = document.createElement('div');
  elmNote.className = 'ytaf-ui-note';
  elmNote.textContent = `No GREEN button on your remote? Open "${SETTINGS_ENTRY_TITLE}" at the bottom of YouTube's side menu.`;
  elmList.appendChild(elmNote);

  return elmList;
}

/**
 * The rows of `options`. Each option's children follow it, nested and dimmed
 * while it is off.
 * @param {import('./config.js').ConfigOption[]} options
 * @returns {HTMLElement[]}
 */
function createOptionRows(options) {
  return options.flatMap((option) => {
    const row = createConfigCheckbox(option);
    if (!option.children) return [row];

    const elmNested = document.createElement('div');
    elmNested.className = 'ytaf-ui-nested';
    for (const child of createOptionRows(option.children)) {
      elmNested.appendChild(child);
    }
    const updateNested = (/** @type {boolean} */ on) => {
      elmNested.classList.toggle('ytaf-ui-nested-off', !on);
    };
    updateNested(configRead(option.key));
    configAddChangeListener(option.key, updateNested);

    return [row, elmNested];
  });
}

function createOptionsPanel() {
  const elmContainer = document.createElement('div');

  elmContainer.classList.add('ytaf-ui-container');
  elmContainer.style['display'] = 'none';
  elmContainer.setAttribute('tabindex', 0);

  const elmHeader = document.createElement('div');
  elmHeader.className = 'ytaf-ui-header';

  const elmHeading = document.createElement('h1');
  elmHeading.textContent = APP_NAME;
  elmHeader.appendChild(elmHeading);

  const elmVersion = document.createElement('div');
  elmVersion.className = 'ytaf-ui-version';
  elmVersion.textContent = `v${__YTAF_VERSION__}`;

  const elmUpdateStatus = document.createElement('span');
  elmUpdateStatus.className = 'ytaf-ui-update-status';
  elmVersion.appendChild(elmUpdateStatus);
  elmHeader.appendChild(elmVersion);

  elmContainer.appendChild(elmHeader);

  const elmTabBar = document.createElement('div');
  elmTabBar.className = 'ytaf-ui-tabs';
  elmContainer.appendChild(elmTabBar);

  /*
   * Only the options scroll: the header, tabs and footer stay in place.
   *
   * Not with native scrolling: YouTube resets `scrollTop` to 0 on any element
   * that scrolls (a capture `scroll` listener on the page). The options move
   * with a `transform` instead, which fires no scroll events, and the panel
   * draws its own scroll indicator.
   */
  const elmBody = document.createElement('div');
  elmBody.className = 'ytaf-ui-body';
  elmContainer.appendChild(elmBody);

  const elmScroller = document.createElement('div');
  elmScroller.className = 'ytaf-ui-scroller';
  elmBody.appendChild(elmScroller);

  const elmScrollbar = document.createElement('div');
  elmScrollbar.className = 'ytaf-ui-scrollbar';
  const elmScrollThumb = document.createElement('div');
  elmScrollThumb.className = 'ytaf-ui-scrollbar-thumb';
  elmScrollbar.appendChild(elmScrollThumb);
  elmBody.appendChild(elmScrollbar);

  let scrollOffset = 0;

  /** @param {number} offset Pixels scrolled from the top. */
  function scrollOptionsTo(offset) {
    const viewHeight = elmBody.clientHeight;
    const contentHeight = elmScroller.offsetHeight;
    const maxOffset = Math.max(0, contentHeight - viewHeight);
    scrollOffset = Math.min(Math.max(0, offset), maxOffset);

    const transform = `translateY(${-scrollOffset}px)`;
    elmScroller.style.transform = transform;
    elmScroller.style.webkitTransform = transform;

    if (maxOffset === 0) {
      elmScrollbar.style.display = 'none';
      return;
    }
    elmScrollbar.style.display = '';
    const thumbHeight = Math.max(24, (viewHeight * viewHeight) / contentHeight);
    const thumbTop = (scrollOffset / maxOffset) * (viewHeight - thumbHeight);
    elmScrollThumb.style.height = `${thumbHeight}px`;
    elmScrollThumb.style.top = `${thumbTop}px`;
  }

  // Keep the focused row inside the visible area, with a little room around
  // it. The row's position is measured against the scroller, not the screen:
  // both move together, so a slide still in progress does not skew it.
  elmBody.addEventListener(
    'focus',
    (evt) => {
      const row = /** @type {HTMLElement} */ (evt.target).parentElement;
      if (!row) return;
      const margin = 16;
      const scrollerTop = elmScroller.getBoundingClientRect().top;
      const rowRect = row.getBoundingClientRect();
      const rowTop = rowRect.top - scrollerTop;
      const rowBottom = rowRect.bottom - scrollerTop;
      const viewHeight = elmBody.clientHeight;

      const controls = sectionControls();
      if (evt.target === controls[controls.length - 1]) {
        // Last option: show the end of the section too (e.g. its note).
        scrollOptionsTo(Infinity);
      } else if (rowBottom + margin > scrollOffset + viewHeight) {
        scrollOptionsTo(rowBottom + margin - viewHeight);
      } else if (rowTop - margin < scrollOffset) {
        scrollOptionsTo(rowTop - margin);
      }
    },
    true
  );

  const elmFooter = document.createElement('div');
  elmFooter.className = 'ytaf-ui-footer';
  elmFooter.textContent = '◀ ▶ Tabs    ▲ ▼ Options    OK Select    BACK Close';
  elmContainer.appendChild(elmFooter);

  /** @type {HTMLButtonElement[]} */
  const tabButtons = [];
  /** @type {HTMLElement[]} */
  const sectionElements = [];
  let activeTab = 0;

  function selectTab(index) {
    activeTab = index;
    tabButtons.forEach((tab, i) => {
      tab.classList.toggle('ytaf-ui-tab-active', i === index);
    });
    sectionElements.forEach((section, i) => {
      section.style.display = i === index ? 'block' : 'none';
    });
    scrollOptionsTo(0);
  }

  function focusActiveTab() {
    tabButtons[activeTab]?.focus();
  }

  /** The focusable controls of the visible section, in document order. */
  function sectionControls() {
    return Array.from(
      sectionElements[activeTab]?.querySelectorAll('input, button') ?? []
    );
  }

  /**
   * @param {string} title
   * @param {HTMLElement[]} content
   */
  function addTab(title, content) {
    const index = tabButtons.length;
    const elmTab = document.createElement('button');
    elmTab.className = 'ytaf-ui-tab';
    elmTab.textContent = title;
    // Moving onto a tab opens it, like YouTube's own side menu.
    elmTab.addEventListener('focus', () => selectTab(index));
    elmTab.addEventListener('click', () => selectTab(index));
    elmTabBar.appendChild(elmTab);
    tabButtons.push(elmTab);

    const elmSection = document.createElement('div');
    elmSection.className = 'ytaf-ui-section';
    for (const elm of content) elmSection.appendChild(elm);

    elmScroller.appendChild(elmSection);
    sectionElements.push(elmSection);
  }

  for (const section of CONFIG_SECTIONS) {
    const content = createOptionRows(section.options);
    if (section.note) {
      const elmNote = document.createElement('div');
      elmNote.className = 'ytaf-ui-note';
      elmNote.textContent = section.note;
      content.push(elmNote);
    }
    addTab(section.title, content);
  }

  addTab('More', [createResetRow(), createShortcutList()]);

  selectTab(0);

  /**
   * Arrow keys, handled here rather than by spatial navigation:
   * - Tab bar: left/right move between tabs, down enters the open section.
   * - Section: up/down move through its options in order; up from the first
   *   goes back to its own tab. Spatial navigation would pick whichever tab is
   *   nearest on screen (switching sections), and skips options scrolled out
   *   of view, so a long section could not be scrolled with the remote.
   */
  function handleArrow(direction) {
    const active = document.activeElement;
    const tabIndex = tabButtons.indexOf(active);

    if (tabIndex !== -1) {
      if (direction === 'left' || direction === 'right') {
        const step = direction === 'right' ? 1 : -1;
        const count = tabButtons.length;
        tabButtons[(tabIndex + step + count) % count].focus();
      } else if (direction === 'down') {
        sectionControls()[0]?.focus();
      }
      return;
    }

    const controls = sectionControls();
    const index = controls.indexOf(active);

    if (index === -1) {
      focusActiveTab();
    } else if (direction === 'up') {
      if (index === 0) focusActiveTab();
      else controls[index - 1].focus();
    } else if (direction === 'down') {
      controls[index + 1]?.focus();
    }
  }

  elmContainer.addEventListener(
    'keydown',
    (evt) => {
      console.debug('Options panel key event:', evt.type, evt.charCode);

      if (evt.keyCode in ARROW_KEY_CODE) {
        handleArrow(ARROW_KEY_CODE[evt.keyCode]);
      } else if (evt.keyCode === 13) {
        // "OK" button

        /**
         * The YouTube app generates these "OK" events from clicks (including
         * with the Magic Remote), and we don't want to send a duplicate click
         * event for those. Youtube uses the `Event` class instead of
         * `KeyboardEvent` so we check for that.
         * See issue #143 and #200 for context.
         */
        if (evt instanceof KeyboardEvent) {
          document.activeElement.click();
        }
      } else if (evt.keyCode === 27) {
        // Back button
        showOptionsPanel(false);
      }

      evt.preventDefault();
      evt.stopPropagation();
    },
    true
  );

  onUpdateStatus((status) => {
    elmUpdateStatus.textContent = status.text ? ` · ${status.text}` : '';
    elmUpdateStatus.classList.toggle(
      'ytaf-ui-update-available',
      status.updateAvailable
    );
  });

  return { elmContainer, focusActiveTab };
}

const { elmContainer: optionsPanel, focusActiveTab } = createOptionsPanel();
document.body.appendChild(optionsPanel);

let optionsPanelVisible = false;

/**
 * What had focus before the panel opened. It gets focus back on closing:
 * YouTube still shows it as focused, and the side menu entry only opens the
 * panel again on OK while it has focus.
 * @type {HTMLElement | null}
 */
let focusBeforePanel = null;

/**
 * Opens or closes the settings panel.
 * @param {boolean} visible
 */
export function showOptionsPanel(visible) {
  if (visible && !optionsPanelVisible) {
    console.debug('Showing and focusing options panel!');
    window.localStorage[OPENED_KEY] = '1';
    const active = document.activeElement;
    focusBeforePanel =
      active instanceof HTMLElement && active !== document.body ? active : null;
    // Back to the stylesheet's `display: flex` (the panel is a flex column).
    optionsPanel.style.display = '';
    focusActiveTab();
    optionsPanelVisible = true;
  } else if (!visible && optionsPanelVisible) {
    console.debug('Hiding options panel!');
    optionsPanel.style.display = 'none';
    optionsPanel.blur();
    optionsPanelVisible = false;
    // Unless YouTube has moved on meanwhile (e.g. opened a video): then it
    // has been hidden or removed.
    if (focusBeforePanel && focusBeforePanel.offsetWidth > 0) {
      focusBeforePanel.focus();
    }
    focusBeforePanel = null;
  }
}

onColorKey('green', () => showOptionsPanel(!optionsPanelVisible));

/**
 * YouTube moves focus on its own while the panel is open: the home screen
 * preview starting, a page finishing loading. Focus then sat on a tile behind
 * the panel and the remote stopped working in it. Send focus back to the
 * control that last had it.
 */
/** @type {HTMLElement | null} */
let lastPanelFocus = null;

document.addEventListener(
  'focusin',
  (evt) => {
    if (!optionsPanelVisible) return;

    const target = /** @type {Node | null} */ (evt.target);
    if (target && optionsPanel.contains(target)) {
      lastPanelFocus = /** @type {HTMLElement} */ (target);
      return;
    }

    console.debug('[ui] focus left the settings panel, taking it back');
    if (lastPanelFocus && optionsPanel.contains(lastPanelFocus)) {
      lastPanelFocus.focus();
    } else {
      focusActiveTab();
    }
  },
  true
);

// Until the settings have been opened once: after that, the user knows.
if (!window.localStorage.getItem(OPENED_KEY)) {
  showNotification(
    `Press GREEN for ${APP_NAME} settings, or find them in YouTube's side menu`,
    8000,
    'green'
  );
}
