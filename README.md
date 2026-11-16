# Eva DSH: Asuka & Rei

Two Evangelion palettes for the DeepSeek Harness Web UI, one plugin.

- **Dark appearance — Asuka Shikinami, EVA-02.** Graphite `#19191D` background, warm ivory text, a red `#B42943` new-session button, a green `#A8CB6B` send button, orange for warnings and work in progress. Asuka's line-art portrait sits at the chat edge.
- **Light appearance — Rei Ayanami, EVA-00.** Porcelain `#F7F9FC` background, cold blue buttons and panels, muted burgundy for errors. Rei's line-art portrait takes the same place.

The palette is switched by the normal DSH appearance setting: **Settings → General → Appearance**. `Dark` enables Asuka, `Light` enables Rei, `System` follows the operating system. In a new session the character stands full-length at the left edge of the chat; once the conversation starts, a quieter portrait appears in the bottom-right corner.

This is an unofficial fan work. See [NOTICE](NOTICE) — not affiliated with khara or DeepSeek.

## Screenshots

Dark appearance — Asuka, EVA-02:

![Dark appearance: graphite and red, Asuka standing at the left edge of a new session](assets/screenshot-dark.png)

Light appearance — Rei, EVA-00:

![Light appearance: porcelain and blue, Rei standing at the left edge of a new session](assets/screenshot-light.png)

## Install

Requires DeepSeek Harness **0.2.2-rc.1 or newer** (the package declares `engines.dsh = ">=0.2.2-rc.1 <0.3.0-0"`).

```sh
# DSH Desktop uses the `desktop` profile
dsh plugin --profile desktop add github:hakudi-a/Eva_dsh_Asuka_Rei

# a plain `dsh web` install uses the `web` profile
dsh plugin --profile web add github:hakudi-a/Eva_dsh_Asuka_Rei
```

Restart the application (in DSH Desktop, quit from the tray — closing the window keeps the host running), then pick an appearance mode in **Settings → General → Appearance**.

The package ships prebuilt JavaScript: no build step and no install scripts.

## Uninstall

```sh
dsh plugin --profile desktop remove dsh-theme-asuka
```

## Compatibility

| | |
|---|---|
| Tested on | DeepSeek Harness Desktop 0.2.2-rc.3 on macOS and Windows |
| Declared | `>=0.2.2-rc.1 <0.3.0-0` |
| Windows | checked visually on DSH Desktop — the screenshots above were taken on Windows; no separate layout audit |
| DSH Web | expected to work the same way; not separately verified |

The theme overrides CSS custom properties (`--dsw-alias-*`, `--dsw-specific-*`) through the client theme API. A future DSH release that renames those tokens will drop the affected colours until the theme is updated.

## How it works

- `index.js` is a Host-side no-op bundle entry — it only exists so the package has a `dsh.bundle` manifest.
- `cordis.patch.yml` inserts the single plugin row `dsh-theme-asuka`.
- `client.js` registers the palette with `ctx.theme.overrideTokens('dsh-theme-asuka', tokens)` and switches between the Asuka and Rei token sets when the resolved appearance changes.
- Illustrations are served by the Host from `/plugins/dsh-theme-asuka/assets/<hash>.png`; the hashed names in `exports` are the cache-busting aliases `client.js` refers to.

## Limitations

- Colours and two illustrations only — the layout, spacing and typography of DSH are untouched.
- The figures are decorative overlays; they do not react to the conversation or to the window size beyond the CSS rules in `client.js`.
- Token names are tied to the DSH release named above.

## Assets and attribution

The four PNG illustrations were generated for this project with an image-generation model. Character names and designs belong to their rights holders; this repository does not license them. Redistribution must keep [NOTICE](NOTICE). The generation briefs are recorded in [docs/ART-PROMPTS.md](docs/ART-PROMPTS.md).

## License

Code and documentation: [MIT](LICENSE). Artwork and third-party names: see [NOTICE](NOTICE).
