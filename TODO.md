# TODO

- [ ] **README screenshots:** `screenshots/1_sm.jpg` and `screenshots/2_sm.jpg` still show the old settings panel. Take new photos on the TV of the redesigned panel (tabs, with a description under each option) and replace them.
- [ ] **Logo:** update the app logo. It's in `assets/`: `icon.svg` plus the PNG sizes (`icon.png`, `mediumLargeIcon.png`, `largeIcon.png`, `extraLargeIcon.png`, `playIcon.png`, `imageForRecents.png`), and the launch images `splashBackground-v1.png` and `bgImage.png`. Homebrew Channel shows `largeIcon.png` from the `main` branch.

## Test on the TV (branch `feat/sponsorblock-skip-button`)

Tested on 2026-12-07 on a 50UR80006LJ (webOS 23), driven through `pnpm inspect`'s DevTools connection. Install with `pnpm install && pnpm package && pnpm run deploy`; `pnpm inspect` gives a DevTools console for the log lines quoted below.

**Still open**

- [ ] **Audio-only message is never readable:** "Audio only · Press BLUE to show the video" is placed inside YouTube's controls, so it's hidden with them, and with the controls open it sits behind the recommendations shelf (only the first and last letters show). Same placement as before this branch; only the text changed. The toast shows fine.
- [ ] **Readability from the couch** (about 3 m): in screenshots, descriptions, "Applies from the next video" labels, notes and the footer are about the size of YouTube's own secondary text. Needs a look from the sofa.
- [ ] **Not tested:** "Couldn't switch to …" (top quality always loaded), the live catch-up and update toasts with "Playback messages" off, old webOS (no device).

**Passed**

- [x] **Side menu entry**, after a fix: YouTube runs a side menu entry's command as soon as the entry gets focus, so moving past the entry (e.g. down to YouTube's Settings) opened the panel. OK only moves focus into the page and resolves no command. The entry now opens the panel on OK while it has focus (also on a Magic Remote click), and closing the panel puts focus back on it. Renamed "AdFree settings": "YouTube AdFree settings" was cut to "YouTube AdFree settin…".
- [x] **Skip button and OK:** shows during the segment with the controls hidden, and OK skips to its end without YouTube pausing or opening its controls. With the controls open it's hidden and OK pauses as usual. Hides after 8 s, and comes back for 8 s when the controls close. Shows when seeking into a segment from outside it. Pausing hides it.
- [x] **Skip button and toasts:** the button is the top of the toasts' stack, so toasts go below it. On its own it stays where it was. A one-line toast moves it down 15 px, a two-line toast or two stacked toasts move it up; there's a gap of about 14 px each time (it used to sit at a fixed height, and a two-line toast slid 6 px under it). The stack lets Magic Remote clicks through to YouTube.
- [x] **More tab:** remote buttons list, GREEN and BLUE keys.
- [x] **Reset all settings:** red "Press OK again", back after 4 s or when moving away, second OK resets and shows a toast, other tabs show their defaults right away.
- [x] **Clock:** nested and dimmed while "Show clock" is off. With `keepWatchPinned: true, showWatch: false` stored, the clock shows, including during playback.
- [x] **Startup hint:** shows on launch when the settings were never opened, not after. It also flashes for a moment when a deep link relaunches the app: webOS injects the userScript into the launcher page (`index.html`, its own empty localStorage) too.
- [x] **Toasts:** dark card with the colored bar.
- [x] **SponsorBlock "Skipping …" toast:** shows about 1.4 s before the skip, in the segment's color, once per skip.
- [x] **"Playback messages" off:** no SponsorBlock toast (the skip still happens); the audio-only toast still shows.
- [x] **Force max resolution:** no toast when the top quality loads.
- [x] **Audio only toast:** "Audio only: on · Press BLUE to show the video" / "Audio only: off".
