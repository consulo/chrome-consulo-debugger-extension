# Chrome Extension for debugging inside Consulo

Debug JavaScript of pages opened in Chrome from [Consulo](https://consulo.io): breakpoints, stepping,
variables and expression evaluation, window size presets, and saving changes made in Chrome DevTools
back into the project.

## Screenshots
![Paused at a breakpoint](store/screenshots/combined-1-paused-at-breakpoint.png)
![Step and inspect variables](store/screenshots/combined-2-step-and-inspect.png)
![Evaluate an expression](store/screenshots/combined-3-evaluate-expression.png)
![A click in the page hits a breakpoint](store/screenshots/combined-4-click-hits-breakpoint.png)
![Extension popup](store/screenshots/chrome-extension-popup.png)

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

## Chrome Web Store
Upload `chrome-consulo-debugger-extension-<version>.zip` from the GitHub release; every upload needs a higher `version` in `manifest.json`.
The store files in `store/` are not part of the package.

### Store listing
- **Summary**: taken from the manifest (`_pluginDescription`, max 132 characters)
- **Description**:

  > Debug the JavaScript of your web pages in Consulo, the IDE.
  >
  > Start a JavaScript Debug configuration in Consulo: Chrome opens the page and the extension connects it to the IDE.
  > - Breakpoints in your project files, also for pages served by the Consulo built-in web server
  > - Stepping, call stack, variables and expression evaluation in Consulo
  > - Window size presets (desktop, tablet, smartphone) to check layouts, managed in Consulo
  > - Changes made in Chrome DevTools can be saved back into the project files
  >
  > The extension talks only to Consulo running on the same computer (127.0.0.1). It sends no data anywhere else.

- **Category**: Developer Tools
- **Store icon**: `img/icon128.png`
- **Screenshots** (1280x800, up to 5): `store/screenshots/*.png`

### Privacy practices
- **Single purpose**: Lets the Consulo IDE debug JavaScript of pages open in Chrome.
- **Permission justifications**:
  - `debugger`: attaches the Chrome DevTools Protocol to the tab that Consulo debugs, to set breakpoints, step through code and read variables for the IDE.
  - `tabs`: finds the tab opened by Consulo by its URL, and follows reloads, navigation and closing of that tab to keep the debug session in sync.
  - `storage`: keeps the extension settings (saving DevTools changes to the project, dismissed warnings).
- **Remote code**: none.
- **Data usage**: no user data is collected; debugging data is exchanged only with Consulo on 127.0.0.1.
