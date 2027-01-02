# Evangelion Theme for DeepSeek Harness Desktop

[English](README.md) · [Русский](README.ru.md) · [中文](README.zh.md)

**Version 1.3.2** is built for DeepSeek Harness Desktop 0.4.0-rc.2. The manifest also keeps the compatibility range for the 0.3 branch starting at 0.3.0-rc.4: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`.

**Dark mode · Asuka Shikinami, EVA-02.** Graphite background `#19191D`, warm light text, a red New Session button `#B42943` and a green send button `#A8CB6B`. Orange highlights warnings and work in progress. Asuka's line-art contour sits at the edge of the chat.

**Light mode · Rei Ayanami, EVA-00.** Porcelain background `#F7F9FC`, cool blue for buttons and panels `#3A6390`, and muted burgundy for errors and selected accents. Rei's contour appears in the chat.

On the new-session screen the heroine stands on the left, while to the right behind the input field a drafting grid and two EVA views down to the knee are visible. The blueprint layers are drawn from sheets by ALHMAZ-ART (see `NOTICE`). The contours of the heroines and the EVAs use the New Session button color of each palette. In a conversation, a muted portrait of the heroine appears in the lower-right corner.

Choose the theme in **Settings → General → Appearance**. "Dark" enables Asuka, "Light" enables Rei, and "System" follows the OS appearance.

`client.js` defines the palettes and their roles. The package applies them through `ctx.theme.overrideTokens`.

## Screenshots

New-session screen with the theme artwork. Workspace and project names, session titles, balances and the promotional line are pixelated for privacy.

### Dark · Asuka, EVA-02

![Dark theme: Asuka and the EVA-02 blueprint on the new-session screen](assets/screenshot-dark.png)

### Light · Rei, EVA-00

![Light theme: Rei and the EVA-00 blueprint on the new-session screen](assets/screenshot-light.png)

## Windows

1. Install DeepSeek Harness Desktop and launch it at least once.
2. Register the CLI through "Manage dsh Command…". Quit the app completely from the menu or the tray icon.
3. Unpack the ZIP and open a new PowerShell window in the folder that contains `dsh-theme-asuka-1.3.2.tgz`.
4. Check the CLI version and install the package.

```powershell
dsh --version
dsh plugin --profile desktop add "./dsh-theme-asuka-1.3.2.tgz" --ignore-scripts
```

Use the CLI that ships with Desktop. If several installations exist, `Get-Command dsh -All` lists their paths.

## macOS

1. Launch DeepSeek Harness at least once, then quit it completely through the app menu or ⌘Q.
2. Unpack the ZIP and open Terminal in the folder that contains `dsh-theme-asuka-1.3.2.tgz`.
3. For the app in the Applications folder, run the commands below. If the app is stored elsewhere, substitute its actual path.

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" --version
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add "./dsh-theme-asuka-1.3.2.tgz" --ignore-scripts
```

## Choosing a theme and uninstalling

The install command also updates a previously installed `dsh-theme-asuka` package. Start Desktop and open **Settings → General → Appearance**. "Dark" enables Asuka, "Light" enables Rei, "System" follows the OS appearance.

To uninstall, quit Desktop completely, run `dsh plugin --profile desktop remove dsh-theme-asuka` with the same CLI, and start the app again.

## Background artwork

The illustrations have a transparent background and were produced with the built-in ImageGen; the EVA blueprint layers adapt sheets by ALHMAZ-ART (see `NOTICE`). The generation briefs are collected in `docs/ART-PROMPTS.md`.

| Asset | Where it appears | Description |
| --- | --- | --- |
| `assets/asuka-full-figure.svg` | New-session screen, dark | Full-length Asuka in a mirrored pose from the user's reference; the contour uses the muted red `#B42943`, the same as the EVA-02 blueprint and the New Session button |
| `assets/rei-full-figure.svg` | New-session screen, light | Full-length Rei with her raised hand at her temple; the graphite-gray contour is colored `#3A6390`, the New Session button color of the light palette |
| `assets/eva-02-blueprint.svg` | Behind the input field, dark | EVA-02 blueprint views on the drafting grid |
| `assets/eva-00-blueprint.svg` | Behind the input field, light | EVA-00 blueprint views on the drafting grid |
| `assets/asuka-linework.png` | Chat, dark | Pale-gray line-art portrait watermark in the lower-right corner |
| `assets/rei-linework.png` | Chat, light | Charcoal-gray line-art portrait watermark in the lower-right corner |

## Documentation and license

DeepSeek Harness Desktop documentation is available in the [official repository](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md). Artwork authorship and third-party credits are listed in `NOTICE`; the theme code is distributed under the MIT License, see `LICENSE`.

This is an unofficial, non-commercial fan project. It is not affiliated with, sponsored by, or endorsed by the Evangelion rights holders or DeepSeek.
