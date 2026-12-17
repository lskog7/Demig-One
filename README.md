# Demig One

A matched light and dark theme collection for terminals, editors, coding agents, browsers, and chat apps. The light palette uses a warm off-white canvas. The dark palette uses a slate canvas with softer syntax colors.

| Color | Light | Dark |
| --- | --- | --- |
| Background | `#f5f5f2` | `#21252b` |
| Foreground | `#383a42` | `#c8ced9` |
| Accent | `#315fc2` | `#82bbf4` |
| Selection | `#d0dffc` | `#364861` |

## Install

Open the folder for your app and follow the steps below.

| App | Installation |
| --- | --- |
| [Rex for Mac](terminal/) | Open **Settings > Themes > Import Theme** and import both palette files. Assign each to its corresponding Light Mode or Dark Mode. |
| [Ghostty](terminal/) | Copy both palette files to `${XDG_CONFIG_HOME:-$HOME/.config}/ghostty/themes/`. Set `theme = light:Demig One Light,dark:Demig One Dark` in your Ghostty config. Explicit background, foreground, cursor, selection, and ANSI palette settings in your config take precedence. |
| [Codex CLI](codex/cli/) | Copy both `.tmTheme` files to `$CODEX_HOME/themes/` (by default `~/.codex/themes/`). Open a fresh session and choose `demig-one-light` or `demig-one-dark` with `/theme`. |
| [Codex Desktop](codex/desktop/) | Copy the full line from the matching `.txt` file. In **Settings > Appearance**, open the theme import for that appearance and paste the line. Both use the built-in One syntax preset. |
| [Pi](pi/) | Copy both JSON files to `~/.pi/agent/themes/`. Select either from `/settings`, or set `"theme": "Demig One Light/Demig One Dark"` in `~/.pi/agent/settings.json` to follow the terminal appearance. |
| [OpenCode CLI](opencode/cli/) | Copy the JSON files to `~/.config/opencode/themes/`. Select **Demig One** in **Settings > Theme** and choose **System** mode to follow the terminal appearance. The two individual variants are also available. |
| [OpenCode Desktop](opencode/desktop/) | Copy the `desktop` folder to `~/.config/opencode/demig-one-desktop/`. Append `"./demig-one-desktop"` to the `plugins` array in `~/.config/opencode/opencode.jsonc`. Restart OpenCode Desktop 2.6.0 or newer, approve the plugin when prompted, and select **Demig One** in **Settings > Appearance**. |
| [VS Code and Cursor](vscode/) | Package the extension from the `vscode` directory with `npx @vscode/vsce package`. Install the resulting `.vsix` with **Extensions: Install from VSIX...** and choose either theme with **Preferences: Color Theme**. |
| [Obsidian](obsidian/) | Copy `manifest.json` and `theme.css` to `<vault>/.obsidian/themes/Demig One/`. Reload the vault and select **Demig One** under **Settings > Appearance > Themes**. |
| [DeepSeek Harness](dsh/) | Install the folder as a local plugin bundle. Enable it and choose **Light**, **Dark**, or **System** in Appearance. The plugin applies the corresponding palette while enabled. |
| [Chrome](chrome/) | Open `chrome://extensions`, turn on **Developer mode**, and use **Load unpacked** on the `light` or `dark` folder. |
| [Firefox](firefox/) | Load `manifest.json` in `about:debugging#/runtime/this-firefox` to try the theme. Permanent installation in standard Firefox requires Mozilla signing. See the [Firefox instructions](firefox/README.md) for packaging and the optional profile CSS. |
| [Mattermost](mattermost/) | Open **Settings > Display > Theme > Custom Theme**, paste the contents of either JSON file into the import field, and save. |
| [Telegram for macOS](telegram-macos/) | In the native macOS app, create a theme in **Appearance**. Open **Edit Theme > Upload from File** and choose the matching `.palette` file. |

## Credits

Demig One adapts the Atom One palettes. The VS Code port includes the original [MIT notice](vscode/LICENSE.txt).

The light Codex CLI theme adapts [One Half Light](https://github.com/sonph/onehalf/blob/master/sublimetext/OneHalfLight.tmTheme) by Son A. Pham. See its [MIT license and copyright notice](codex/cli/LICENSE-onehalf.txt).
