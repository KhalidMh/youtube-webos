# TODO

- [ ] **README screenshots:** `screenshots/1_sm.jpg` and `screenshots/2_sm.jpg` still show the old settings panel. Take new photos on the TV of the redesigned panel (tabs, with a description under each option) and replace them.
- [ ] **Logo:** update the app logo. It's in `assets/`: `icon.svg` plus the PNG sizes (`icon.png`, `mediumLargeIcon.png`, `largeIcon.png`, `extraLargeIcon.png`, `playIcon.png`, `imageForRecents.png`), and the launch images `splashBackground-v1.png` and `bgImage.png`. Homebrew Channel shows `largeIcon.png` from the `main` branch.

## Test on the TV (branch `feat/sponsorblock-skip-button`)

Built and checked with lint, tests and `test:compat` only; none of this has run on a TV yet. Install with `pnpm install && pnpm package && pnpm run deploy`; `pnpm inspect` gives a DevTools console for the log lines quoted below.

**Most likely to need fixing**

- [ ] **Side menu entry:** "YouTube AdFree settings" shows at the bottom of YouTube's side menu (console: `[settings-entry] Added to the side menu`), and selecting it opens the settings panel. If it's missing, the side menu response may be shaped differently than `src/side-menu-entry.js` expects. If it shows but does nothing, YouTube may not send its command through `resolveCommand` (`src/settings-entry.ts`).
- [ ] **Skip button and OK** (turn on SponsorBlock → "Ask before skipping"):
  - During an intro or sponsor segment, with the player controls hidden, the button shows and OK skips to the end of the segment. YouTube must not also pause or open its controls.
  - With the controls open, the button is hidden and OK works as usual. This relies on `ytlr-watch-default[hybridnavfocusable="true"]` meaning "controls hidden" (`src/skip-button.js`).
  - The button hides after 8 s, and comes back for another 8 s once the controls close again.
  - Seeking into the middle of a segment shows the button. Pausing hides it.
  - It doesn't cover, or get covered by, a toast at the same time (e.g. at the start of a video).

**Settings panel**

- [ ] **Readability:** descriptions, "Applies from the next video" labels, notes and the footer are readable from the couch (about 3 m).
- [ ] **More tab:** the remote buttons list shows, and the colored GREEN and BLUE keys look right.
- [ ] **Reset all settings:** the first OK turns the button red with "Press OK again", and it goes back after 4 s or when moving away. The second OK resets everything and shows a toast. Options in other tabs show their defaults without reopening the panel.
- [ ] **Clock:** "Also during playback" is nested under "Show clock" and dimmed while that's off. With an older install that had "Always show clock" on, the clock is still shown after updating.
- [ ] **Startup hint:** it shows on launch until the settings have been opened once (by GREEN or the side menu), then never again.

**Toasts**

- [ ] The restyled toasts look right: dark card and colored bar on the left, with no layout jump when they fade.
- [ ] The SponsorBlock "Skipping …" toast (with "Ask before skipping" off) shows about 1.5 s before the skip, in the segment's color, once per skip.
- [ ] "Playback messages" off hides the SponsorBlock and live catch-up toasts. Audio-only, update and catch-up paused/resumed toasts still show.
- [ ] With "Force max resolution" on, there is no toast when the top quality loads, and "Couldn't switch to …" when it doesn't.
- [ ] Audio only (BLUE): new toast text, and the bigger "Audio only · Press BLUE to show the video" message.
- [ ] **Old webOS** (if you have one, webOS 3–4): the panel, toasts and Skip button render, and nothing errors in the console.
