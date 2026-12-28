# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [0.7.1] - 2026/12/28 (fork)

### Changed

- The app uses the YouTube icon and logo instead of the traffic cone: home screen, app switcher and launch image.
- The SponsorBlock Skip button is on the left side of the screen, and slightly transparent.

### Fixed

- The TV's home screen kept the old app icon after an update: the icon files now get a new name when they change.

## [0.7.0] - 2026/12/07 (fork)

### Added

- "Ask before skipping" (SponsorBlock tab): a Netflix-style Skip button during a marked segment instead of the automatic skip; press OK to skip.
- "AdFree settings" entry in YouTube's side menu, for remotes without a Green button: select it and press OK.
- "More" tab in the settings: the remote's buttons, and "Reset all settings".
- "Playback messages" option, to turn off the toasts for SponsorBlock skips and live catch-up jumps.
- Options that don't apply right away say when they will (next video, next page, next app start).

### Changed

- Toasts look like the settings panel, and their wording is plainer.
- The SponsorBlock toast shows about 1.5 s before the skip, in the segment's color.
- The quality toast only shows when the highest quality couldn't be selected.
- The startup hint stays up longer and stops once the settings have been opened.
- "Always show clock" is now "Also during playback", under "Show clock".
- The app is called YouTube AdFree everywhere (the panel said "webOS YouTube Extended").
- Bigger, brighter small text in the settings panel.

## [0.6.0] - 2026/11/27 (fork)

Community pull requests from [webosbrew/youtube-webos](https://github.com/webosbrew/youtube-webos) that were not merged upstream.

### Fixed

- [#499](https://github.com/webosbrew/youtube-webos/pull/499): Fix `stringify` hook throwing on non-cloneable values, which left videos stuck loading (@shricharan-ks)
- [#507](https://github.com/webosbrew/youtube-webos/pull/507): Fix `EventTarget` construction on webOS 3.x/4.x (@Bouliw)
- [#495](https://github.com/webosbrew/youtube-webos/pull/495): Fix LG remote color buttons and duplicate settings toggles (@shricharan-ks)
- [#493](https://github.com/webosbrew/youtube-webos/pull/493): Restore playback position after forcing max quality (@Bouliw)
- [#487](https://github.com/webosbrew/youtube-webos/pull/487): Wait for network before loading YouTube (@wapenshaw)
- [#482](https://github.com/webosbrew/youtube-webos/pull/482): Fix casting from phone to TV (#401) while still blocking the webOS Cast service (new option) (@trigrab)
- [#488](https://github.com/webosbrew/youtube-webos/pull/488): Also filter the home screen YouTube loads before the userScript (@aktiwers)
- [#491](https://github.com/webosbrew/youtube-webos/pull/491): Validate HTTPS origin for direct content targets (@Pochonski)

### Added

- [#490](https://github.com/webosbrew/youtube-webos/pull/490): Also remove the Shorts entry from the side menu (@aktiwers)
- [#504](https://github.com/webosbrew/youtube-webos/pull/504): Add option to disable "Continue watching?" auto-pause (@hodlroad)
- [#481](https://github.com/webosbrew/youtube-webos/pull/481): Add option to pin the watch (@DavidVodus)
- [#472](https://github.com/webosbrew/youtube-webos/pull/472): Add auto-translated English subtitles option (@DavidVodus)
- [#467](https://github.com/webosbrew/youtube-webos/pull/467): Add option to force VP09 video codec (@RF1705)
- [#463](https://github.com/webosbrew/youtube-webos/pull/463): Add automatic live stream catch-up (@aedalzotto)

### Added (fork)

- Hide product/merch QR codes shown during videos (upstream #385). On by default. Filters based on [NicholasBly/youtube-webos](https://github.com/NicholasBly/youtube-webos).
- Hide sign-in prompts in guest mode (upstream #359). On by default.
- Option to hide the "Most relevant" row on the subscriptions page (upstream #376). English UI only.
- Update notice: checks this fork's Homebrew Channel repository once a day and shows a notification when a newer version is available. Can be turned off.
- Redesigned settings panel: tabs (Content, Playback, SponsorBlock, Interface), a one-line description under every option, on/off switches, and remote navigation that scrolls long sections. Kept light so it stays responsive on slow TVs.

### Fixed (fork)

- Settings panel: the remote stopped working in it when YouTube moved focus on its own (e.g. the home screen preview starting).

### Changed

- [#489](https://github.com/webosbrew/youtube-webos/pull/489): Upgrade thumbnails in the data instead of the DOM (@aktiwers)
- "Prefer VP9 codec" (#467, originally "Force VP09 video codec") is off by default in this fork, so AV1/codec selection is unchanged unless enabled.

## [0.5.3] - 2026/04/18

### Fixed

- [#444](https://github.com/webosbrew/youtube-webos/pull/444): Fix YTAF not loading due to YouTube's Trusted Types enforcement (@fire332)

## [0.5.2] - 2026/04/18

### Fixed

- [#443](https://github.com/webosbrew/youtube-webos/pull/443): Fix adblock and Shorts removal (@fire332)

### Changed

- [#443](https://github.com/webosbrew/youtube-webos/pull/443): Invalidate Babel cache on config change (@fire332)
- [#442](https://github.com/webosbrew/youtube-webos/pull/442): Add syntax compatibility validation for build artifacts (@fire332)

## [0.5.1] - 2026/04/16

### Added

- [#383](https://github.com/webosbrew/youtube-webos/pull/383): Add option to bypass the "Who's Watching?" account selection screen (@fire332)
- [#435](https://github.com/webosbrew/youtube-webos/pull/435): Add additional image assets (@GA251)
- [#436](https://github.com/webosbrew/youtube-webos/pull/436): Show YTAF version in the settings menu (@jesvijonathan)
- [#436](https://github.com/webosbrew/youtube-webos/pull/436): Polish YTAF settings menu visuals (@jesvijonathan)

### Fixed

- [#433](https://github.com/webosbrew/youtube-webos/pull/433): Fix the app failing to load on webOS 3 due to a syntax error in the bundle (@fire332)
- [#409](https://github.com/webosbrew/youtube-webos/pull/409): Fix blank thumbnails in the Shorts shelf (@LeviSnoot)
- [#332](https://github.com/webosbrew/youtube-webos/pull/332): Fix adblock bypass caused by server-side backoff producing fake buffering (@fire332)

### Changed

- [#418](https://github.com/webosbrew/youtube-webos/pull/418): Migrate package manager from npm to pnpm (@fire332)
- [#417](https://github.com/webosbrew/youtube-webos/pull/417), [#432](https://github.com/webosbrew/youtube-webos/pull/432): Update dependencies (@fire332)
- [#417](https://github.com/webosbrew/youtube-webos/pull/417): Migrate Babel config to `preset-typescript` (@fire332)
- [#417](https://github.com/webosbrew/youtube-webos/pull/417): Swap `@webos-tools/cli` with a fork that supports Node.js v24 (@fire332)
- [#434](https://github.com/webosbrew/youtube-webos/pull/434): Format `yt-fixes.css` with Prettier (@fire332)
- [#438](https://github.com/webosbrew/youtube-webos/pull/438): Generate `appinfo.json` version from `package.json` to streamline releases (@fire332)

## [0.5.0] - 2025/11/10

### Added

- [#331](https://github.com/webosbrew/youtube-webos/pull/331): Add option to remove video end screens (@fire332)
- [#321](https://github.com/webosbrew/youtube-webos/pull/321): Add audio-only mode and colour-coded toasts (@jesvijonathan)
- [#372](https://github.com/webosbrew/youtube-webos/pull/372): Allow casting with the TV turned off for newer webOS version (@GAA251)

### Fixed

- [#316](https://github.com/webosbrew/youtube-webos/pull/316): Fix language switching reliability (@fire332; thanks to @reisxd)
- [#361](https://github.com/webosbrew/youtube-webos/pull/361): Improve reliability of automatic video quality upgrades (@fire332)
- [#355](https://github.com/webosbrew/youtube-webos/pull/355): Prevent `fetch` hook exceptions when URLs omit a scheme (@fire332)
- [#346](https://github.com/webosbrew/youtube-webos/pull/346): Block the built-in webOS Chromecast service to fix conflict with Chromecast overlay in newer webOS (@fire332)
- [#374](https://github.com/webosbrew/youtube-webos/pull/374): Improve CSS selector used by the watch shadow fix (@fire332)

### Changed

- [#344](https://github.com/webosbrew/youtube-webos/pull/344): Update dependencies and development tooling (@fire332)
- [#330](https://github.com/webosbrew/youtube-webos/pull/330): Misc developer experience improvements (@fire332)

## [0.4.1] - 2025/07/28

### Fixed

- [#313](https://github.com/webosbrew/youtube-webos/pull/313): Fix `async` keyword leaking into bundle (@fire332)

## [0.4.0] - 2025/07/25

### Fixed

- [#298](https://github.com/webosbrew/youtube-webos/pull/298): Remove ads from shorts reel (@pwNBait)
- [#302](https://github.com/webosbrew/youtube-webos/pull/302): Fix sponsorblock segment overlay (@fire332)
- [#304](https://github.com/webosbrew/youtube-webos/pull/304): Fix appearance of YTAF settings menu (@jesvijonathan)
- [#308](https://github.com/webosbrew/youtube-webos/pull/308): Fix video quality not upgraded after transition from preview -> watch (@fire332)
- [#305](https://github.com/webosbrew/youtube-webos/pull/305): Fix exceptions for new gradient cards in library tab (@fire332)
- [#305](https://github.com/webosbrew/youtube-webos/pull/305): Fix exceptions in adblock.js (@fire332)

### Added

- [#299](https://github.com/webosbrew/youtube-webos/pull/299): Add option to display time in UI (@ChTosar)
- [#305](https://github.com/webosbrew/youtube-webos/pull/305): Add option to force max video quality playback (@fire332)

## [0.3.8] - 2025/05/10

### Fixed

- [#290](https://github.com/webosbrew/youtube-webos/pull/290): Fix "Remove Shorts from subscriptions" feature for new page format (@JaCzekanski)

## [0.3.7] - 2025/04/05

### Added

- [#273](https://github.com/webosbrew/youtube-webos/pull/273): Integrate recap/preview skipping for SponsorBlock (@LeviSnoot)

### Fixed

- [#278](https://github.com/webosbrew/youtube-webos/pull/278): Fix default shadow class name (@gartnera)
- [#280](https://github.com/webosbrew/youtube-webos/pull/280): Fix CSS patches for new YT class naming (@fire332)

## [0.3.6] - 2025/01/05

### Fixed

- [#235](https://github.com/webosbrew/youtube-webos/pull/235): Fix shorts (@fire332)

## [0.3.5] - 2024/12/27

### Added

- [#201](https://github.com/webosbrew/youtube-webos/pull/201): Blocked shorts in subscriptions tab (@JaCzekanski)
- [#236](https://github.com/webosbrew/youtube-webos/pull/236): Add option to upgrade thumbnail quality (@fire332)

### Fixed

- [#104](https://github.com/webosbrew/youtube-webos/pull/104): Disabled SponsorBlock on previews (@alyyousuf7)
- [#204](https://github.com/webosbrew/youtube-webos/pull/204): Fixed transparency under UI (@atomjack; thanks to @reisxd)
- [#239](https://github.com/webosbrew/youtube-webos/pull/239): Fix missing math font (@fire332)
- [#240](https://github.com/webosbrew/youtube-webos/pull/240): Fix missing voice search (@fire332)
- [#242](https://github.com/webosbrew/youtube-webos/pull/242): Fix checkbox click in the YTAF config UI (@fire332)

### Changed

- [#179](https://github.com/webosbrew/youtube-webos/pull/179), [#183](https://github.com/webosbrew/youtube-webos/pull/183): Updated CLI instructions (@throwaway96, @ShalokShalom)
- [#206](https://github.com/webosbrew/youtube-webos/pull/206): Added old WebKit to targeted browsers (@throwaway96)
- [#208](https://github.com/webosbrew/youtube-webos/pull/208): Changed description of enableSponsorBlockMusicOfftopic setting (@throwaway96)
- [#234](https://github.com/webosbrew/youtube-webos/pull/234): Update dependencies (@fire332)
- [#238](https://github.com/webosbrew/youtube-webos/pull/238): Misc dev changes (@fire332)

## [0.3.4] - 2024/04/23

### Added

- [#164](https://github.com/webosbrew/youtube-webos/pull/164): Added an issue template for bugs (@throwaway96)

### Changed

- [#146](https://github.com/webosbrew/youtube-webos/pull/146): Updated a bunch of dev stuff (@fire332)
- [#150](https://github.com/webosbrew/youtube-webos/pull/150): Added myself to FUNDING.yml (@throwaway96)

## [0.3.3] - 2024/03/31

### Added

- [#142](https://github.com/webosbrew/youtube-webos/pull/141): Blocked some additional ads (@throwaway96)
- [#144](https://github.com/webosbrew/youtube-webos/pull/144): Added support for config change listeners (@throwaway96)
- [#149](https://github.com/webosbrew/youtube-webos/pull/149): Added ability to hide YouTube logo (@throwaway96; thanks to @fire332 and @tomikaka22)

### Fixed

- [#103](https://github.com/webosbrew/youtube-webos/pull/103): Fixed SponsorBlock on videos with chapters (@alyyousuf7)
- [#131](https://github.com/webosbrew/youtube-webos/pull/131): Fixed minor README issue (@ANewDawn)
- [#141](https://github.com/webosbrew/youtube-webos/pull/141): Fixed black background behind video menu (@throwaway96; thanks to @reisxd)
- [#143](https://github.com/webosbrew/youtube-webos/pull/143): Fixed duplicate click bug (@throwaway96)

### Changed

- [#128](https://github.com/webosbrew/youtube-webos/pull/128): Updated workflows and dependencies (@throwaway96)
- [#133](https://github.com/webosbrew/youtube-webos/pull/133): Changed various dev stuff (@throwaway96)
- [#134](https://github.com/webosbrew/youtube-webos/pull/134): Refactored config/UI code (@throwaway96)
- [#138](https://github.com/webosbrew/youtube-webos/pull/138): Changed webpack to production mode by default (@throwaway96)
- [#145](https://github.com/webosbrew/youtube-webos/pull/145): Made observing attributes optional in waitForChildAdd() (@throwaway96)

## [0.3.2] - 2024/03/07

### Added

- [#100](https://github.com/webosbrew/youtube-webos/pull/100): Blocked "Sponsored" tiles (@alyyousuf7)

### Fixed

- [#95](https://github.com/webosbrew/youtube-webos/pull/95): Fixed the appearance of YouTube in the app (@0xBADEAFFE)
- [#96](https://github.com/webosbrew/youtube-webos/pull/96): Fixed launch functionality broken by #95 (@fire332)
- [#102](https://github.com/webosbrew/youtube-webos/pull/102): Fixed minor dev-related stuff (@alyyousuf7)
- [#106](https://github.com/webosbrew/youtube-webos/pull/106), [#120](https://github.com/webosbrew/youtube-webos/pull/120): Updated outdated documentation (@throwaway96)

## [0.3.1] - 2022/01/27

### Fixed

- [#24](https://github.com/webosbrew/youtube-webos/pull/24): Fixed playback time
  tracking again

## [0.3.0] - 2022/01/15

### Fixed

- [#14](https://github.com/webosbrew/youtube-webos/pull/14): Fixed voice search
  on certain TV models
- [#21](https://github.com/webosbrew/youtube-webos/pull/21): Fixed screensaver
  kicking in during non-16:9 videos playback

### Changed

- [#19](https://github.com/webosbrew/youtube-webos/pull/19): Updated internal
  dependencies, cleaned up build setup

## [0.2.1] - 2021/12/26

## Fixed

- Fixed rendering on 720p TVs
- Disabled update prompt on startup

## [0.2.0] - 2021/12/23

### Added

- Added support for autostart (requires manual setup, see
  [README](README.md#autostart))

### Fixed

- Fixed deeplinking from voice search results
- Fixed in-app voice search button on webOS 5.x
- Fixed screensaver kicking in on sponsor segment skips
- Fixed playback time tracking

## [0.1.1] - 2021/11/21

### Fixed

- Use alternative SponsorBlock API URL to work around untrusted Let's Encrypt
  certificates
- Increase initial notification delay

## [0.1.0] - 2021/11/14

### Added

- [#10](https://github.com/FriedChickenButt/youtube-webos/issues/1): Added SponsorBlock integration
- Added configuration UI activated by pressing green button

## [0.0.2]

### Added

- [#2](https://github.com/FriedChickenButt/youtube-webos/issues/2): Added DIAL startup support.
- [#3](https://github.com/FriedChickenButt/youtube-webos/issues/3): Added webOS 3.x support.
- Enabled quick start.
- Disabled default splash screen

### Fixed

- Disabled back button behaviour to open the Home deck.

## [0.0.1]

### Added

- Created basic web app which launches YouTube TV.

[Unreleased]: https://github.com/webosbrew/youtube-webos/compare/v0.3.1...HEAD
[0.3.1]: https://github.com/webosbrew/youtube-webos/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/webosbrew/youtube-webos/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/webosbrew/youtube-webos/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/webosbrew/youtube-webos/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/webosbrew/youtube-webos/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/webosbrew/youtube-webos/compare/0.0.2...v0.1.0
[0.0.2]: https://github.com/webosbrew/youtube-webos/compare/0.0.1...0.0.2
[0.0.1]: https://github.com/webosbrew/youtube-webos/releases/tag/0.0.1
