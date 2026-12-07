/**
 * A Netflix-style "Skip intro" button in the bottom-right corner. Pressing OK
 * on the remote presses it.
 *
 * OK also belongs to YouTube (it shows the player controls), so the button is
 * shown, and takes OK, only while the player has focus with its controls
 * hidden: the same check as the clock (watch.js). With the controls open, OK
 * works as usual.
 */

import './skip-button.css';

const OK_KEY = 13;

const button = document.createElement('div');
button.className = 'ytaf-skip-button ytaf-skip-button-hidden';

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
/** The current OK press was taken from YouTube: so are its other events. */
let swallowingOk = false;

function playerHasFocus() {
  return (
    document
      .querySelector('ytlr-watch-default')
      ?.getAttribute('hybridnavfocusable') === 'true'
  );
}

/**
 * Shows the button, or updates it. Call it again as playback goes on: it hides
 * itself while the player controls are open.
 * @param {string} text
 * @param {string} color The dot's color.
 * @param {() => void} handler Called when OK is pressed.
 */
export function showSkipButton(text, color, handler) {
  if (!button.parentNode) document.body.appendChild(button);
  if (label.textContent !== text) label.textContent = text;
  dot.style.backgroundColor = color;
  onPress = handler;
  // Not `classList.toggle(name, force)`: old WebKit may lack `force`.
  if (playerHasFocus()) button.classList.remove('ytaf-skip-button-hidden');
  else button.classList.add('ytaf-skip-button-hidden');
}

export function hideSkipButton() {
  onPress = null;
  button.classList.add('ytaf-skip-button-hidden');
}

/** @param {KeyboardEvent} evt */
function handleKey(evt) {
  if (evt.keyCode !== OK_KEY && evt.charCode !== OK_KEY) return;

  if (evt.type === 'keydown' && !evt.repeat) {
    swallowingOk = Boolean(onPress) && playerHasFocus();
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
