/**
 * A Netflix-style "Skip intro" button in the bottom-right corner. Pressing OK
 * on the remote presses it.
 *
 * OK also belongs to YouTube (it shows the player controls), so the button is
 * shown, and takes OK, only while the player has focus with its controls
 * hidden: the same check as the clock (watch.js). With the controls open, OK
 * works as usual.
 *
 * Like Netflix's, it hides after a few seconds so a long segment isn't
 * covered the whole way. It comes back for as long again each time the
 * controls close (any key opens them), so it's never far away.
 *
 * It sits at the top of the toasts' stack (notifications.js): a toast shown
 * at the same time goes below it instead of under it.
 */

import { getNotificationContainer } from './notifications';
import './skip-button.css';

const OK_KEY = 13;
const VISIBLE_MS = 8000;

/** The button's place in the stack: a line of its own, like each toast. */
const slot = document.createElement('div');
slot.className = 'ytaf-skip-button-slot';

const button = document.createElement('div');
button.className = 'ytaf-skip-button ytaf-skip-button-hidden';
slot.appendChild(button);

const dot = document.createElement('span');
dot.className = 'ytaf-skip-button-dot';
const label = document.createElement('span');
const keyHint = document.createElement('span');
keyHint.className = 'ytaf-skip-button-key';
keyHint.textContent = 'OK';
button.appendChild(dot);
button.appendChild(label);
button.appendChild(keyHint);

/** @type {(() => void) | null} */
let onPress = null;
/** What the button is for, e.g. the segment: a new one starts a new timer. */
let currentId = /** @type {unknown} */ (null);
/** When the button last came on screen, if it's on screen. */
let visibleSince = /** @type {number | null} */ (null);
let timedOut = false;
/** The current OK press was taken from YouTube: so are its other events. */
let swallowingOk = false;

function playerHasFocus() {
  return (
    document
      .querySelector('ytlr-watch-default')
      ?.getAttribute('hybridnavfocusable') === 'true'
  );
}

/** @param {boolean} visible */
function setVisible(visible) {
  // Not `classList.toggle(name, force)`: old WebKit may lack `force`.
  if (visible) button.classList.remove('ytaf-skip-button-hidden');
  else button.classList.add('ytaf-skip-button-hidden');
}

function isOnScreen() {
  return !button.classList.contains('ytaf-skip-button-hidden');
}

/**
 * Shows the button, or updates it. Call it again as playback goes on (a few
 * times a second): it hides itself while the player controls are open, and
 * after `VISIBLE_MS` on screen.
 * @param {unknown} id What the button skips; the same value while it's the
 *   same thing.
 * @param {string} text
 * @param {string} color The dot's color.
 * @param {() => void} handler Called when OK is pressed.
 */
export function showSkipButton(id, text, color, handler) {
  if (!slot.parentNode) {
    const stack = getNotificationContainer();
    stack.insertBefore(slot, stack.firstChild);
  }
  if (label.textContent !== text) label.textContent = text;
  dot.style.backgroundColor = color;
  onPress = handler;

  if (id !== currentId) {
    currentId = id;
    visibleSince = null;
    timedOut = false;
  }

  if (!playerHasFocus()) {
    // Controls open: the button steps aside, and gets a fresh timer after.
    visibleSince = null;
    timedOut = false;
    setVisible(false);
    return;
  }

  const now = Date.now();
  visibleSince ??= now;
  if (now - visibleSince > VISIBLE_MS) timedOut = true;
  setVisible(!timedOut);
}

export function hideSkipButton() {
  onPress = null;
  currentId = null;
  visibleSince = null;
  timedOut = false;
  setVisible(false);
}

/** @param {KeyboardEvent} evt */
function handleKey(evt) {
  if (evt.keyCode !== OK_KEY && evt.charCode !== OK_KEY) return;

  if (evt.type === 'keydown' && !evt.repeat) {
    // Only a button the user can see takes OK.
    swallowingOk = Boolean(onPress) && isOnScreen() && playerHasFocus();
    if (!swallowingOk) return;
    const handler = /** @type {() => void} */ (onPress);
    hideSkipButton();
    handler();
  }
  if (!swallowingOk) return;

  evt.preventDefault();
  evt.stopImmediatePropagation();
  if (evt.type === 'keyup') swallowingOk = false;
}

window.addEventListener('keydown', handleKey, true);
window.addEventListener('keypress', handleKey, true);
window.addEventListener('keyup', handleKey, true);
