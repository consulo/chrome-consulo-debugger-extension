# Chrome Extension for debugging inside Consulo

Debug JavaScript of pages opened in Chrome from [Consulo](https://consulo.io): breakpoints, stepping,
variables and expression evaluation, window size presets, and saving changes made in Chrome DevTools
back into the project.

## How to Install (Chrome Based)
 * Download `chrome-consulo-debugger-extension-<version>.zip` from the latest [release](https://github.com/consulo/incubating-chrome-consulo-debugger-extension/releases/latest)
 * Unpack zip to `dir`
 * Go to `Chrome` -> `Settings` -> `Extensions`
 * Turn on `Developer Mode`
 * Click on button `Load unpacked` and select `dir` where extension was extracted

## How to Debug a Page
 * In Consulo, create a `JavaScript Debug` run configuration with the page url
 * Start it with `Debug` - Chrome opens the page and the extension attaches the debugger

## Development
The repository root is the extension: load it with `Load unpacked` to try changes.

## Release
 * Raise `version` in `manifest.json`
 * Run the `Release` workflow - it packages the extension, creates the `v<version>` tag and the GitHub release with the zip
