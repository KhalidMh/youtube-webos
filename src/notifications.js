import { configRead } from './config';
import './notifications.css';

/** Accent colors, from the settings panel's palette (ui.css). */
const COLOR_MAP = {
  red: '#ff4e45',
  green: '#4caf50',
  yellow: '#ffd600',
  blue: '#3ea6ff',
  grey: 'rgba(255, 255, 255, 0.4)',
  none: 'rgba(0, 0, 0, 0)'
};

/**
 * The bottom-right corner's stack: toasts are added at the bottom, and the
 * Skip button (skip-button.js) sits at the top, so neither covers the other.
 * @returns {HTMLElement}
 */
export function getNotificationContainer() {
  /** @type {HTMLElement | null} */
  let container = document.querySelector('.ytaf-notification-container');
  if (!container) {
    container = document.createElement('div');
    container.classList.add('ytaf-notification-container');
    document.body.appendChild(container);
  }
  return container;
}

/**
 * Shows a toast in the bottom-right corner.
 * @param {string} text
 * @param {number} [time] How long it stays, in ms.
 * @param {string} [color] The accent: a name from `COLOR_MAP`, or any CSS
 * color.
 */
export function showNotification(text, time = 3000, color = 'grey') {
  const container = getNotificationContainer();

  const elm = document.createElement('div');
  const message = document.createElement('div');
  message.classList.add('message');
  message.classList.add('message-hidden');

  const accent = document.createElement('span');
  accent.classList.add('message-accent');
  accent.style.backgroundColor = COLOR_MAP[color] || color;
  message.appendChild(accent);
  message.appendChild(document.createTextNode(text));

  elm.appendChild(message);
  container.appendChild(elm);

  setTimeout(() => {
    message.classList.remove('message-hidden');
  }, 100);
  setTimeout(() => {
    message.classList.add('message-hidden');
    setTimeout(() => {
      elm.remove();
    }, 300);
  }, time);
}

/**
 * A toast about something the app did on its own during playback (a
 * SponsorBlock skip, a live catch-up jump): shown only with "Playback
 * messages" on. Answers to the user's own actions use `showNotification`.
 * @param {string} text
 * @param {number} [time]
 * @param {string} [color]
 */
export function showPlaybackMessage(text, time, color) {
  if (configRead('showPlaybackMessages')) showNotification(text, time, color);
}
