# Demig One theme

Light and dark Demig One palettes for the DeepSeek Harness Web GUI.

The plugin registers an alias-token override layer through `ctx.theme`, so it follows the built-in Light, Dark, and System appearance preference: the light palette applies while the GUI is light, the dark palette while it is dark.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#f5f5f2` | `#21252b` |
| Primary text | `#383a42` | `#c8ced9` |
| Secondary text | `#565d69` | `#abb5c4` |
| Accent | `#315fc2` | `#82bbf4` |
| Sidebar | `#f5f5f2` | `#21252b` |

The same values back the Demig One palettes in Rex, Codex, VS Code, Obsidian, Pi, and OpenCode: the One ladder for surfaces and text, the Ghostty ANSI colors for accents and syntax.

## Limitations

- The plugin recolors the GUI; it does not change fonts or font sizes. Set those in Settings.
- A third-party theme cannot appear in the Appearance picker, so the layer is always on while the plugin is enabled. Disable it to return to the stock palette.
