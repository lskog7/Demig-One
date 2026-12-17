# OpenCode Desktop

Requires OpenCode Desktop 2.6.0 or newer, which loads GUI plugins in the Psychoscript format (`plugin.toml` + `init.js`).

## Install

1. Copy this folder to `~/.config/opencode/demig-one-desktop/`.
2. Add the local plugin to the `plugins` array in `~/.config/opencode/opencode.jsonc`:

   ```jsonc
   {
     "plugins": ["./demig-one-desktop"]
   }
   ```

3. Restart OpenCode Desktop, approve the plugin when prompted, and select **Demig One** in **Settings > Appearance**.

The theme is registered as `demig-one-desktop:demig-one` and follows the System, Light, or Dark color scheme. The old Electron `gui-experimental.cjs` plugin is no longer supported by OpenCode Desktop 2.6.0. Custom CSS overrides for the composer and review panels cannot be ported to the new theme API.
