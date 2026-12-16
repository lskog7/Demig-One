# Demig One theme

Recolors the DeepSeek Harness Web GUI with the Demig One palettes used in Rex, Codex, VS Code, Obsidian, Pi, and OpenCode.

## What changes

The plugin registers one alias-token override layer through the Client theme service. The layer carries both palettes, and the presenter picks the one matching the current color scheme, so the theme follows the built-in Light, Dark, and System preference rather than replacing it.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#f5f5f2` | `#21252b` |
| Raised surfaces | `#ffffff`, `#fafafa`, `#f0f0ed` | `#282c34`, `#2c313a`, `#333842` |
| Primary text | `#383a42` | `#c8ced9` |
| Secondary text | `#565d69` | `#abb5c4` |
| Tertiary text | `#626875` | `#9ca7b9` |
| Captions | `#6e7581` | `#8b96a6` |
| Accent (links, states, focus ring) | `#315fc2` | `#82bbf4` |
| Sidebar column (same as canvas) | `#f5f5f2` | `#21252b` |
| Selection | `#d0dffc` | `#364861` |
| Code block | `#ebebe8` | `#1b1d23` |
| Inline code, user bubble | `#ebebe8` | `#2c313a` |

Surfaces and text come from the One ladder; accents, states, diff marks, and syntax colors come from the Ghostty ANSI set that the other Demig One themes use. Syntax highlighting covers the shiki token palette, so highlighted code blocks match the plain ones.

On macOS the sidebar is a native vibrancy panel: the theme replaces its tint, both washes, and the four glass fills with opaque colours, so the column is the canvas colour (`#f5f5f2` light, `#21252b` dark) with no wallpaper showing through and the New Session control is a solid white surface. Menus, popovers, docks, tooltips and toasts are opaque as well, and the plugin leaves the stock menu backdrop filter untouched.

## Use

Nothing to configure. The palette follows Appearance: choose Light, Dark, or System in Settings, and the matching Demig One variant applies. Disable the plugin in Plugins to return to the stock palette.

## Limitations

- Fonts and font sizes stay a Settings choice; the plugin does not set them.
- A third-party theme cannot be listed in the Appearance picker, so the layer is always active while the plugin is enabled.
- The dark palette is lighter than the stock dark canvas, and the light palette is warmer than the stock white; documents and previews rendered by other tools keep their own colors.
