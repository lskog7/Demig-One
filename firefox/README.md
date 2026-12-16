# Demig One for Firefox

One theme with light and dark palettes for tabs, the address bar, menus, the sidebar, and new tabs.

## Try the theme

Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `manifest.json`. Demig One appears in the Themes section of `about:addons`. Temporary installation lasts until Firefox restarts.

## Install permanently

Run this from the `firefox` directory to package the theme:

```sh
zip demig-one.xpi manifest.json
```

Submit the package for signing through the [Mozilla Add-on Developer Hub](https://addons.mozilla.org/developers/). Self-distribution gives you a signed file you can install via **Install Add-on From File** in `about:addons`.

## Optional profile CSS

The files in `profile-css/` style Firefox chrome and the built-in home and new-tab pages. Open the active profile directory from `about:support` and place the three CSS files in its `chrome` subdirectory. If you already use `userChrome.css` or `userContent.css`, merge the rules into your existing files. Enable `toolkit.legacyUserProfileCustomizations.stylesheets` in `about:config` and restart Firefox. The profile CSS can override colors from the packaged theme.
