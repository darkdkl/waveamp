# WaveAMP

**English** | [Русский](README.ru.md)

A retro-style desktop audio player with internet radio, in the spirit of
classic Winamp: dark chrome, a glowing LCD and a real equalizer with 10 or
19 bands.
Runs on macOS, Windows and Linux.

**Also for VS Code:** WaveAMP in the editor sidebar —
[waveamp-vscode](https://github.com/darkdkl/waveamp-vscode).

<p align="center">
  <img src="docs/header.png" alt="WaveAMP in four of its color schemes" width="100%" />
</p>

<p align="center">
  <img src="docs/player.png" alt="The 19-band equalizer and the playlist, with cover art" width="400" />
  <img src="docs/chords.png" alt="Chords of the playing song above the playlist" width="400" />
</p>

<p align="center">
  <img src="docs/separate.png" alt="Separate windows: the player, the equalizer, the chords and the playlist snapped together" width="743" />
</p>

<p align="center">
  <img src="docs/radio.png" alt="Radio: the station's current track and saved track titles" width="400" />
  <img src="docs/settings.png" alt="Settings" width="373" />
</p>

## Features

- **Player** — play, pause, stop, seeking and volume; add local files with a
  button or drag & drop
- **Playlist** — resizable, plays through to the next track automatically,
  with search that dims the tracks that don't match; drag tracks to reorder
  them (the playing track keeps playing)
- **Tags** — "Artist — Title" and duration from file tags (ID3, FLAC/Vorbis,
  MP4 and more); legacy Cyrillic (cp1251) and mis-decoded UTF-8 tags are
  repaired. Long titles scroll on the display — back and forth, in a loop or
  once, at the speed you choose
- **Cover art** — the album cover (embedded in the file or `cover.jpg` /
  `folder.jpg` next to it) or the radio station's logo shows dimmed behind the
  display and in the system "Now Playing"; can be turned off in Settings
- **Equalizer** — 10 bands (60 Hz–16 kHz), or 19 finer bands (31 Hz–16 kHz)
  that follow the sliders exactly, plus preamp, real audio processing
  through the Web Audio API. 18 presets based on the classic Winamp presets,
  with automatic preamp headroom, and a Custom preset that remembers your own
  settings
- **Visualizer** — modes in the LCD, switched by clicking it: LED
  spectrum, L/R needle meters and an oscilloscope. Smooth or peak response.
  Shows the actual signal, independent of the volume
- **Visualizer presets** — the fourth mode opens the display into a large
  picture powered by [projectM](https://github.com/projectM-visualizer/projectm),
  compatible with MilkDrop presets (`.milk`): WaveAMP's own built-in presets plus
  any folder of `.milk` files, automatic changes, full screen
- **Internet radio** — station search through the
  [Radio Browser API](https://www.radio-browser.info/) with country, region
  and genre filters, plus favorites. Stations can also be added by hand from a
  stream URL or a .pls/.m3u link. The equalizer and visualizer work on radio
  streams too
- **Saved track titles** — the display shows the track playing on the station;
  save the titles you like to a list and copy them
- **Clock** on the display for radio, and optionally alternating with the track
  time during playback
- **Color scheme** — presets plus hue, saturation and body color sliders
- **Skins** — `.waveskin` files installed from Settings: colors, textures,
  button images (shared or per button), knobs, icons and the display font;
  the color sliders fine-tune any skin. The format is described in
  [docs/skins.md](docs/skins.md)
- **Hotkeys** — configurable shortcuts that work on any keyboard layout, with
  optional global hotkeys
- **Media keys and system Now Playing** (macOS Control Center, Windows media
  overlay)
- **Tray icon** with an optional close-to-tray mode
- **Chords of the playing song** — analyses a track on request and shows the
  previous, current and next chord with guitar fingerings as it plays, with
  capo and a simpler mode; tracks of CUE albums too. The chords can pop out
  into their own window and stretch up to the whole screen; all on your
  computer. On the radio the
  chords are detected live as the station plays: they come about a second
  late and are less accurate than for files, since there is no look ahead and
  speech or adverts get in the way
- **Separate windows** — the equalizer, the chords and the playlist/radio can
  live in their own windows that snap to each other and to the screen edges,
  move with the player and remember where they were (on a Linux Wayland
  desktop the player then runs through XWayland)
- **Moving the player** — by any empty spot, not only by the title bar
- **HTTP / SOCKS5 proxy** for the radio
- **Update check** — tells you when a new version is out, with a link to its
  download page
- **English and Russian interface**, adjustable UI scale; your playlist,
  equalizer, favorites and layout are restored on the next launch

## WaveAMP for VS Code

The same player — the look, the playlist, the equalizer and internet radio —
also lives in the VS Code sidebar. Get the `.vsix` from the
[waveamp-vscode releases](https://github.com/darkdkl/waveamp-vscode/releases/latest)
and install it with **Extensions: Install from VSIX…**; everything else is in
the [waveamp-vscode](https://github.com/darkdkl/waveamp-vscode) repository.

<p align="center">
  <img src="docs/vscode.png" alt="WaveAMP in the VS Code sidebar" width="260" />
</p>

## Download

Installers are on the [Releases](https://github.com/darkdkl/waveamp/releases/latest)
page; every update of `main` is built and published automatically.

| System | File |
|---|---|
| macOS 13+ (Apple Silicon) | `WaveAMP-<version>-arm64.dmg` |
| Windows 10/11 (x64) | `WaveAMP-Setup-<version>.exe` |
| Linux (x64) | `WaveAMP-<version>-x86_64.AppImage` |
| Linux (ARM64) | `WaveAMP-<version>-arm64.AppImage` |

The builds aren't signed with a developer certificate, so the system warns
about an unknown publisher on first launch:

- **macOS**: drag WaveAMP to Applications, then clear the quarantine flag macOS
  puts on downloaded files — run in Terminal:

  ```bash
  xattr -cr /Applications/WaveAMP.app
  ```

  Without it macOS may say the app "is damaged" or "can't be verified".
  Alternatively, try to open the app, then go to System Settings → Privacy &
  Security → "Open Anyway".
- **Windows**: "More info" → "Run anyway" in the SmartScreen dialog
- **Linux**: `chmod +x WaveAMP-*.AppImage` before running. AppImages need
  FUSE 2: if the app doesn't start and complains about FUSE, install it —
  `sudo apt install libfuse2t64` on Debian 13 and Ubuntu 24.04+ (`libfuse2` on
  older releases) — or start it with `--appimage-extract-and-run`.

## Building from source

TypeScript without UI frameworks, built with [electron-vite](https://electron-vite.org/)
(Vite) and tested with Vitest. Requires Node.js 20.19+.

```bash
npm install
npm run dev
```

`npm run dev` starts the app with hot reload; `npm start` runs a production build.

Checks:

```bash
npm run typecheck
npm test
```

Installers:

```bash
npm run build:mac
npm run build:linux
npm run build:win
```

## Feedback

Bug reports and ideas are welcome in [Issues](https://github.com/darkdkl/waveamp/issues) —
see [CONTRIBUTING.md](CONTRIBUTING.md). Security issues: [SECURITY.md](SECURITY.md).

## Third-party libraries

- [Electron](https://www.electronjs.org/) — desktop shell (MIT; Chromium and its
  components under their own licenses)
- [music-metadata](https://github.com/Borewit/music-metadata) — audio file tags
  (MIT)
- [projectM](https://github.com/projectM-visualizer/projectm) — the visualizer
  presets engine, compiled to WebAssembly (LGPL-2.1)
- [@wasm-audio-decoders/flac](https://github.com/eshaz/wasm-audio-decoders) —
  FLAC decoding for chord analysis, built on
  [libFLAC](https://github.com/xiph/flac) (MIT; libFLAC under BSD-3-Clause),
  with [codec-parser](https://github.com/eshaz/codec-parser) (LGPL-3.0)
- [fflate](https://github.com/101arrowz/fflate) — reading `.waveskin` skin
  archives (MIT)

The full list with license texts is generated into `THIRD_PARTY_LICENSES.txt`
before every run and build (`npm run licenses`), shipped next to the app and
opened from Settings → System → About.

## License

Copyright © 2026 Dark.Dmake

WaveAMP is free software: you can redistribute it and/or modify it under the
terms of the [GNU General Public License](LICENSE), version 3 or (at your
option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT
ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

## Trademarks

Winamp is a trademark of its respective owner. WaveAMP is an independent
project, not affiliated with or endorsed by the owner of Winamp; Winamp is
mentioned here only to describe the player's style and the origin of the
equalizer presets. MilkDrop is mentioned to name the visualizer preset format
(`.milk`) that projectM supports and to credit its author.

## Acknowledgements

Internet radio in WaveAMP is powered by [Radio Browser](https://www.radio-browser.info/) —
a free station database that its community fills in, like Wikipedia; the data
is in the public domain, and its author keeps the servers running with the help
of sponsors. Thank you for making it exist and keeping it open.

The visualizer presets run on [projectM](https://github.com/projectM-visualizer/projectm) —
the open-source reimplementation of MilkDrop that its team has been developing
for years. Thank you to the projectM developers and to Ryan Geiss for the
original MilkDrop. For thousands more presets, download the
["Cream of the Crop"](https://github.com/projectM-visualizer/presets-cream-of-the-crop)
collection curated by ISOSCELES and choose its folder in Settings → Interface →
Visualization.
