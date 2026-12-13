# Changelog

All notable changes to WaveAMP are documented here. The project follows
[Semantic Versioning](https://semver.org/): new features bump the minor
version, fixes bump the patch version.

## [1.40.0] — 2026-12-13

### Added
- Drag to reorder with the mouse in the playlist, the radio search results,
  the favorite stations and the saved track names; an insertion line shows
  where the row will land, the list scrolls near its edges, and the playing
  track keeps playing. The order of the playlist, the favorites and the saved
  names is kept between launches

## [1.39.0] — 2026-11-09

### Added
- Install skin… in Settings → Interface → Skin: pick a `.waveskin` file and the
  player checks it, copies it and turns it on; a skin with the same name is
  replaced after a question, and a skin that fails the checks is not installed

### Changed
- Open skins folder is now Show skins folder, a quieter button next to Install
  skin…

## [1.38.0] — 2026-11-09

### Added
- Skins can give a button a face of its own, with its own hovered, pressed and
  switched-on states, instead of the face shared by all buttons. The format is
  described in docs/skins.md

### Changed
- A skin is now only a `.waveskin` file; folders in the skins folder are no
  longer read
- A skin that is over a size limit or misses a file is no longer loaded in
  parts: it stays in the skins list with the reason and can't be picked
- Skin images are limited to 1.4 MB each, so that every allowed image is shown

## [1.37.0] — 2026-11-08

### Added
- Skins: Settings → Interface → Skin picks the look of the player from the
  built-in skin or from skins put into the skins folder (the button below
  opens the folder). A skin sets the colors of the body, buttons, text,
  lists, menus and the visualizer and suggests a color scheme; the color
  sliders still fine-tune it, and Reset goes back to the skin's colors. A skin
  that can't be read is left out of the list, and when the selected skin is
  removed or breaks, the player switches to the built-in one
- Skins can bring images: a texture for the body and for the display,
  button faces for the normal, hovered, pressed and switched-on states
  (stretched by their edges), slider knobs, their own icons for the transport
  and panel buttons, which take the color scheme's color, and a font for the
  display
- A `.waveskin` file (a zip with `skin.json` and its files, at the top or in
  one folder) works as it is when put into the skins folder, next to skins
  kept as plain folders. The list follows the folder by itself, and changes to
  the selected skin show up at once
- The skin format is described for skin authors in docs/skins.md

## [1.36.1] — 2026-11-05

### Changed
- Releases carry only the installers: the macOS zip and the auto-update
  files (latest*.yml, .blockmap) are no longer built, since the update check
  only reads the latest release on GitHub and links to its page
- The Linux x64 AppImage is named with its architecture:
  `WaveAMP-<version>-x86_64.AppImage`

## [1.36.0] — 2026-11-03

### Changed
- The radio search works like the playlist search: the magnifier button or
  Ctrl+F (⌘F on macOS) puts the search field into the radio header in place
  of its title, stations are found as you type, Enter searches at once, and
  Esc or the magnifier button closes the search. The list of stations gets
  the space of the old filter and search lines
- The country, region and genre filters moved into a menu behind the filter
  button in front of the search field, which shows the chosen country code
  and genre; Reset clears them. The filters work as before
- Adding and editing a station opens a small form under the radio header
  instead of a separate page. A click elsewhere or Esc closes it and keeps
  what you typed for a new station; Cancel clears it
- Countries are named in the interface language, in the filters and under
  station names, and the filters no longer show station counts

### Fixed
- A long country name no longer breaks the radio filter into several lines
- Moving the player by an empty spot no longer counts as a click, so open
  menus and forms stay open

## [1.35.0] — 2026-11-03

### Added
- Search in the playlist: the magnifier button or Ctrl+F (⌘F on macOS, can
  be changed in the hotkey settings) puts a search field into the playlist
  header. Tracks that match every word you type stay bright, the others are
  dimmed, and the list scrolls to the match; Enter and Shift+Enter or the
  arrows move between matches. The search never starts a track: a click plays
  it as before. Esc or the magnifier button closes the search

## [1.34.2] — 2026-11-03

### Fixed
- After a pause the radio plays on from where it was paused, so the track
  title from the live air no longer matches what you hear: until the station
  reconnects, the display now says «Delayed broadcast, resumed from pause»
  in turn with the station name, and DELAY in place of LIVE. Stop now
  disconnects from the station, and Play after it tunes in to the live air
  again, with the track titles
- When a station closes the stream, for example after a long pause, the radio
  reconnects to the same station instead of switching to the next favorite

## [1.34.1] — 2026-10-28

### Fixed
- The counters on the radio's favorites and saved titles buttons are no longer
  cut off at the right edge

## [1.34.0] — 2026-10-27

### Added
- The player can be moved by any empty spot, not only by its title bar:
  the gaps between buttons, the section headers and titles, the equalizer
  labels and the margins. Buttons, sliders, lists and screens work as before,
  and a move starts only after the mouse travels a few pixels. With separate
  windows this works in every window. On a Linux Wayland desktop without
  separate windows the player still moves by its title bar

## [1.33.0] — 2026-10-27

### Added
- Chords on the radio: «Detect chords» listens to the playing station and
  shows its chords live, about a second late; the key appears after some
  twenty seconds of music. Pausing or changing the station stops it. Live
  detection is less accurate than the analysis of files
- When the next chord is not known yet, an empty fretboard stands in its
  place, on the radio and at the end of a song

## [1.32.1] — 2026-10-27

### Fixed
- Chords of a track from a CUE album in one FLAC or WAV file are found from
  that track alone, so the 20-minute limit counts the track, not the whole
  album. FLAC and WAV files are read in parts for the analysis, which takes
  far less memory on long and hi-res files; playback is unchanged

## [1.32.0] — 2026-10-26

### Added
- The chords window can be stretched by the grips in its bottom corners, up
  to the whole screen; the chords and fingerings grow with it so they can be
  read from across the room. A double click on its header fills the screen
  and brings it back
- Without separate windows, the button in the chords header pops them out
  into a window of their own beside the player and brings them back. The
  popped-out window is not remembered: after a restart the chords are back
  under the equalizer. With separate windows the chords window keeps its
  place and size

## [1.31.0] — 2026-10-26

### Changed
- Chords are a section of their own between the equalizer and the playlist,
  opened by the guitar button next to the playlist button; they show with
  the radio too. «Simpler» and «Capo» sit in the section header. With
  separate windows it gets a window of its own between the equalizer and
  the playlist
- The settings button moved to the title bar, on the side opposite the
  window buttons

## [1.30.1] — 2026-10-26

### Changed
- The chords screen is taller and shows the previous, current and next chord
  side by side, each fingering with its name below; on a chord change the row
  slides left like a tape. The strip of upcoming chords under it is gone

### Fixed
- The capo list opens inside the window instead of running past its right
  edge
- Fmaj7-style shapes up the neck (F#maj7, G#maj7) no longer show a barre
  across the muted string

## [1.30.0] — 2026-10-26

### Added
- Chords of the playing song: the guitar button in the playlist header opens
  a block above the list, and «Detect chords» analyses the track in a few
  seconds. It shows the current chord with its fingering, the next one and
  the chords ahead, and follows playback and seeking. Capo (0–7) moves the
  shapes, «Simpler» turns sevenths into plain chords. Major, minor and
  seventh chords are recognised; the key picks sharps or flats. Local files
  up to 20 minutes (for a CUE album, the whole album file); everything runs
  on the computer

## [1.29.1] — 2026-10-18

### Added
- Settings → Interface → Mouse wheel on the equalizer: standard or natural.
  On the first launch it follows the system (macOS natural scrolling, the
  GNOME mouse setting on Linux) and can be changed by hand

## [1.29.0] — 2026-10-18

### Changed
- In the 19-band equalizer the outer bands are shelves: 31 Hz lifts or cuts
  everything below it and 16 kHz everything above it, so the lowest bass and
  the "air" respond on any record. The curve no longer dips between 11 and
  16 kHz and no longer falls off past the outer bands

## [1.28.2] — 2026-10-18

### Added
- The mouse wheel over an equalizer band or the preamp moves it by 1 dB

### Fixed
- No more clicks when switching between 10 and 19 equalizer bands or moving
  the sliders: the filters change smoothly
- With the visualizer shown on the display, the format no longer overlaps
  the track title
- The custom equalizer keeps one preamp for 10 and 19 bands, so switching
  the band count no longer changes it

## [1.28.1] — 2026-10-18

### Changed
- The display no longer switches between STEREO/MONO and the format: the
  format stays in place, with a small S (stereo) or a dimmed M (mono) above
  the play mark

## [1.28.0] — 2026-10-18

### Added
- Settings → Interface → Equalizer: 10 or 19 bands. The 19 bands sit half an
  octave apart from 31 Hz to 16 kHz in the same window, and the sound follows
  the sliders: the player works out the real filter gains so that
  neighbouring bands don't add up. Presets read their curve at the new bands;
  each mode keeps its own custom settings

### Changed
- Choosing a preset lowers the preamp by at most 1 dB instead of 3

## [1.27.0] — 2026-10-18

### Added
- Settings → Interface → Separate windows: the equalizer and the
  playlist/radio move into their own windows, in the same order under the
  player. The windows snap to each other and to the screen edges, the ones
  docked to the player move with it, minimize with it and come back where they
  were on the next launch; the settings window docks too. Each window closes
  with ✕ in its header, on the side set in "Window buttons". On a Linux
  Wayland desktop the player runs through XWayland while the option is on,
  so the change applies after a restart there

### Changed
- One rule for the section headers: the equalizer, playlist and radio
  headers share the same height and spacing
- The section buttons share one size and style (34×21, like the old Reset):
  the playlist, radio tabs, search, station form and saved titles buttons,
  the preset list, the radio filters and the input fields; Reset became a ↺
  icon

## [1.26.0] — 2026-10-17

### Added
- The display shows the format next to the time: the codec with the bitrate
  (MP3 320, AAC 128) or, for lossless files, with the bit depth (FLAC 16). It
  takes turns with STEREO/MONO every few seconds. Constant bitrates come from
  the file or the station's stream; variable ones are measured while playing

### Changed
- The right block of the display has a fixed width in every mode, with equal
  gaps around the spectrum and a smaller font; the time, LIVE, STEREO and the
  bookmark share one center line, and the play mark is centered on the text

## [1.25.1] — 2026-10-12

### Changed
- A cleaner app icon: the bars lose their knobs, get wider gaps and a
  crisper glow, and sit on a plate that matches the player's body

## [1.25.0] — 2026-10-12

### Added
- Settings → System → Station catalog shows the radio mirror in use, opens
  the folder with `radio-sources.json`, and can look for mirrors again right
  away (a failed attempt keeps the last working mirror)

## [1.24.1] — 2026-10-12

### Fixed
- With a proxy turned on, radio catalog mirrors are looked up only through
  the proxy (the direct DNS lookup is skipped)
- The proxy is applied before the player window opens, so no early request
  can go around it

## [1.24.0] — 2026-10-12

### Added
- Radio catalog mirrors are found automatically (DNS SRV record, then the
  catalog's server list) and cached for a day; the last working mirror is
  tried first, so a dead mirror no longer slows down every request
- The mirror list lives in `radio-sources.json` in the app's settings
  folder (copied from the built-in list on first use); if it stops working,
  the player falls back to the built-in list
- When no mirror answers, the radio search says that the station catalog is
  unavailable and that favorites and your own stations still work

## [1.23.2] — 2026-10-11

### Changed
- Radio streams identify the player as WaveAMP with its version instead of
  the browser engine, and requests no longer carry a link to the repository

## [1.23.1] — 2026-10-10

### Fixed
- When the equalizer is off, its bands, preset list and Reset are locked
  instead of only looking dimmed
- Closing the player while Settings is open no longer shows an "Object has
  been destroyed" error

## [1.23.0] — 2026-10-10

### Changed
- On/off settings and the equalizer use one sliding switch instead of
  "On/Off" buttons and links
- The equalizer's Reset is a button
- When the equalizer is off, its bands are dimmed; they can still be moved
- Disabled controls look the same everywhere

## [1.22.2] — 2026-10-10

### Changed
- Dim text on the display (scale, station name, EQ values, placeholders) is
  easier to read in every color scheme: its brightness now adapts to the hue
  so it always keeps the same contrast against the display

## [1.22.1] — 2026-10-10

### Changed
- The bookmark for saving a radio track on the display is easier to hit: its
  click area is taller and lights up on hover
- The app icon drops the small tip after the bars

## [1.22.0] — 2026-10-10

### Added
- Long track titles scroll on the display: back and forth (the default), in a
  loop or once. Settings → Interface sets the mode and the speed. On the radio
  the station name waits until a long track title has scrolled through

## [1.21.0] — 2026-10-10

### Changed
- New app icon and a matching logo in the window title. On macOS the icon
  now has the same size as other apps in the Dock

## [1.20.1] — 2026-10-06

### Changed
- Settings → About shows the standard GPL notice that the program comes
  without any warranty

## [1.20.0] — 2026-10-06

### Added
- Apple Lossless (ALAC) in `.m4a` files now plays, with seeking, the
  equalizer and the visualizer. It also works for CUE albums ripped to ALAC

## [1.19.0] — 2026-10-06

### Added
- CUE sheets: an album ripped as one file plays as separate tracks with
  their own titles, times and seeking. Add the audio file, its `.cue` or the
  whole folder. Tracks inside one file follow each other without a pause.
  Sheets in UTF-8, UTF-16 and Windows-1251 are read correctly

## [1.18.0] — 2026-10-06

### Changed
- Resize the playlist, the radio list and the Settings window by the bottom
  edge or the bottom-right corner, like a regular window

## [1.17.1] — 2026-10-06

### Fixed
- With a preset on the display, switching tracks or stations no longer makes
  the display jump while STEREO / MONO is being detected

## [1.17.0] — 2026-10-06

### Changed
- Visualizer presets load several times faster, and broken presets no longer
  crash or hang the app (projectM 4.1.8)
- The presets mode starts with a random preset again and, within a session,
  continues with the preset you left

## [1.16.0] — 2026-10-06

### Added
- Stereo widening in Settings → System → Stereo width, switched on separately
  for tracks and for radio: whatever is spread between the channels sounds
  wider, while vocals and bass stay in the centre. One strength slider snaps to
  weak, medium and strong, and pseudo-stereo gives mono sources some space
- A STEREO / MONO indicator on the display for tracks and radio

### Changed
- The track length on the display is as bright as LIVE
- The System tab of Settings starts with Stereo width, followed by tray,
  updates, proxy, logging and about

## [1.15.2] — 2026-10-06

### Removed
- The Starship preset

## [1.15.1] — 2026-10-05

### Fixed
- The radio filters list every country and region alphabetically in a
  scrollable list
- The playlist and radio lists can't be made shorter than four stations

## [1.15.0] — 2026-10-05

### Added
- A new built-in visualizer preset, Fire: flames that rise higher where the
  music is louder — low notes on the left, high notes on the right — with
  sparks and a flare on the beat

## [1.14.0] — 2026-10-05

### Changed
- The presets mode always starts with the LED Spectrum preset

## [1.13.3] — 2026-10-04

### Changed
- Test builds report a -test version everywhere, so they can't be mistaken for
  a release, and offer the release of the same version as an update

## [1.13.2] — 2026-10-04

### Changed
- The Starship preset runs smoothly in full screen, with a steel ship, grey
  rocks and distant stars behind the nebula; the engine flame follows the bass

## [1.13.1] — 2026-10-04

### Changed
- The spectrum and the VU meters are less sensitive and no longer pin on loud
  tracks

## [1.13.0] — 2026-10-03

### Added
- New built-in visualizer presets: Starship, a neon ship flying into a nebula
  past meteors and speeding up on the beat, and Logo, the WaveAMP sliders
  moving with the bass, mids and treble over a glowing waveform

### Changed
- A new app icon and title mark: the three sliders now form a play sign
- The LED Spectrum preset moves more smoothly

## [1.12.0] — 2026-10-03

### Added
- A Slow visualizer response in Settings; the former Smooth response is now
  called Medium

### Changed
- All visualizers show the sound before the equalizer and the preamp

## [1.11.0] — 2026-10-03

### Changed
- The built-in visualizer presets are now WaveAMP's own. Any folder of
  MilkDrop presets (`.milk`) can still be added in Settings; the README links
  a large free collection

## [1.10.0] — 2026-10-03

### Added
- Visualizer presets in full screen: the ⤢ button, F or a double click on the
  picture; Esc, F or a double click leave it. The cursor and the preset bar
  hide after a few seconds without mouse movement

## [1.9.0] — 2026-10-03

### Added
- Visualizer presets: the fourth visualizer mode opens the display into a
  large picture powered by projectM, compatible with MilkDrop presets — a
  built-in selection plus your own folder and automatic changes

### Changed
- "Saved tracks" in the radio panel is now "Track titles" (tooltip "Saved track
  titles"): it keeps titles, not the tracks themselves

## [1.8.0] — 2026-10-03

### Added
- The Settings window has a handle at the bottom, like the lists in the player
  window, to drag its height

### Changed
- The Settings window keeps a fixed width; only its height can be changed

## [1.7.0] — 2026-10-03

### Added
- The display shows whether playback is playing, paused or stopped, next to
  the track length or LIVE; the Play or Pause button lights up accordingly
- The Settings button stays pressed while Settings is open and closes it when
  clicked again
- Settings → Interface → "Window buttons": left or right. Defaults to the left
  on macOS and to the right on Windows and Linux

### Changed
- The clock on the display is slightly dimmer than the track time

### Fixed
- The mark before the player name in the title bar sat below the text; it now
  matches the height of the letters

## [1.6.1] — 2026-10-02

### Fixed
- Hotkeys work again after clicking the volume or seek slider
- Play with an empty playlist opens the file picker, like Space
- A station whose logo fails to load shows its letter instead of an empty box
- Radio on pause or while connecting: LIVE dims and the last track title and
  the bookmark are hidden, so an outdated track can't be saved

## [1.6.0] — 2026-10-02

### Added
- Radio: the display shows a clock instead of "--:--"
- Settings → Interface → "Clock in player mode": during playback the track
  time alternates with the clock

## [1.5.0] — 2026-10-02

### Added
- Radio: the display shows the track playing on the station; the bookmark next
  to it (or H) saves the track to the new "Saved tracks" list in the radio panel

## [1.4.1] — 2026-10-02

### Fixed
- Opening and closing the EQ, playlist and radio panels no longer stutters
  during playback on macOS: the spectrum is now drawn on a canvas instead of
  hundreds of page elements, and the window uses the system's own resize
  animation

## [1.4.0] — 2026-10-02

### Added
- Cover art: the album cover — embedded in the file, or `cover`, `folder`,
  `front` or `album` .jpg/.png next to it — shows dimmed behind the display;
  for radio it is the station's logo. Settings → Interface → "Cover art on
  display" turns it off. The system "Now Playing" shows the cover too

### Development
- TypeScript strict mode is on for the whole codebase

## [1.3.3] — 2026-10-02

### Fixed
- The player and Settings windows appear already in the saved look (color,
  language, scale, open panels) instead of flashing the defaults first
- The check for updates on launch now runs once the window is shown and the
  proxy is applied; on macOS its dialog is a standalone window, so it is no
  longer lost on the frameless player. Each step is written to the log
- The EQ On/Off button keeps the right text after switching the language
- The time display resets when the playlist is cleared
- Previous skips over unplayable tracks backwards instead of bouncing forward

### Development
- The source is now TypeScript, built with electron-vite (Vite); `npm run dev`
  starts the app with hot reload
- The player and the main process are split into focused modules, with all
  IPC handlers in one place
- 121 unit tests

## [1.3.2] — 2026-10-02

### Security
- Radio stream addresses are checked right before playback: only http and
  https links are opened, and favorites with any other scheme are dropped
  when the config is loaded

### Development
- Unit tests (Vitest) and a check that runs on every pull request
- Merging without a version bump no longer re-publishes the current release

## [1.3.1] — 2026-10-01

### Fixed
- Files that can't be played (broken, missing or in an unsupported format)
  are struck through in the playlist and skipped instead of stopping playback
- WMA, APE, MIDI, AIFF, AMR, WavPack and Musepack files are no longer added
  to the playlist, since they can't be played

## [1.3.0] — 2026-10-01

### Added
- Add a radio station by hand: the + button in the radio panel takes a name
  and a stream URL and saves the station straight to Favorites. Links to
  .pls and .m3u playlists are resolved to the stream address. Stations
  added this way can be edited with the ✎ button
- "Add radio station" hotkey action (unassigned by default, set it in
  Settings → Hotkeys)

## [1.2.0] — 2026-10-01

### Changed
- Updates are no longer downloaded and installed automatically (installing
  failed on the unsigned macOS build). On launch WaveAMP checks for a new
  version and offers Download (opens the release page), Later or Skip this
  version; Settings → System → Updates shows the same link
- The electron-updater dependency is gone

## [1.1.0] — 2026-10-01

### Changed
- The Settings window follows the UI scale, both its content and its size
- More compact default size; scale steps are 70–150% in 10% steps

## [1.0.0] — 2026-10-01

First public release.

### Player
- Local playback with a resizable playlist, drag & drop and auto-advance
- "Artist — Title" and durations from file tags (ID3, FLAC/Vorbis, MP4 and
  more); repairs legacy cp1251 and mis-decoded UTF-8 tags
- 10-band equalizer with preamp, 18 presets with automatic preamp headroom and
  a remembered Custom preset
- Visualizer modes in the LCD — LED spectrum, L/R needle meters, oscilloscope —
  with smooth or peak response

### Internet radio
- Station search via the Radio Browser API with country, region and genre
  filters, and favorites
- HTTP / SOCKS5 proxy support

### Desktop integration
- Media keys and system Now Playing
- Configurable hotkeys, optional global hotkeys
- Tray icon and close-to-tray
- Automatic updates from GitHub Releases

### Interface
- Color schemes with hue, saturation and body color
- English and Russian, adjustable UI scale, state restored on launch

[1.2.0]: https://github.com/darkdkl/waveamp/releases/tag/v1.2.0
[1.1.0]: https://github.com/darkdkl/waveamp/releases/tag/v1.1.0
[1.0.0]: https://github.com/darkdkl/waveamp/releases/tag/v1.0.0
