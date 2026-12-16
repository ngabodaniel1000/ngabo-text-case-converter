# Ngabo Text Case Converter

**Convert selected text into different naming conventions directly inside Visual Studio Code.**

Ngabo Text Case Converter is a lightweight VS Code extension designed to help developers quickly transform text into popular naming formats without manually rewriting variable names, function names, class names, or other identifiers.

## Features

Convert selected text into seven different naming conventions:

| Format | Example |
|---|---|
| UPPERCASE | `HELLOWORLD` |
| lowercase | `helloworld` |
| camelCase | `helloWorld` |
| PascalCase | `HelloWorld` |
| snake_case | `hello_world` |
| kebab-case | `hello-world` |
| CONSTANT_CASE | `HELLO_WORLD` |

### 1. Right-Click Menu

Select any text in your editor, right-click, and choose **Convert Text** to access the available conversion options.

### 2. Keyboard Shortcuts

Convert selected text using keyboard shortcuts.

| Action | Shortcut |
|---|---|
| UPPERCASE | `Ctrl + Shift + U` |
| lowercase | `Ctrl + Shift + L` |
| camelCase | `Ctrl + Shift + C` |
| PascalCase | `Ctrl + Shift + P` |
| snake_case | `Ctrl + Shift + S` |
| kebab-case | `Ctrl + Shift + K` |
| CONSTANT_CASE | `Ctrl + Shift + E` |

Note: Shortcuts may conflict with other VS Code commands or extensions. You can customize them in Keyboard Shortcuts.

### 3. Instant Text Replacement

The extension automatically replaces your selected text with the converted result.

No need to copy and paste manually.

## How to Use

1. Open Visual Studio Code.
2. Open any text-based file.
3. Select the text you want to convert.
4. Right-click and select **Convert Text**.
5. Choose your preferred naming convention.

Alternatively, use the available keyboard shortcuts.

## Example

Original text:

`helloWorldDeveloper`

Possible conversions:

- UPPERCASE: `HELLOWORLDDEVELOPER`
- lowercase: `helloworlddeveloper`
- camelCase: `helloWorldDeveloper`
- PascalCase: `HelloWorldDeveloper`
- snake_case: `hello_world_developer`
- kebab-case: `hello-world-developer`
- CONSTANT_CASE: `HELLO_WORLD_DEVELOPER`

## Requirements

- Visual Studio Code.
- No additional runtime dependencies required.

## Extension Commands

- `ngabo-text-case-converter.uppercase`
- `ngabo-text-case-converter.lowercase`
- `ngabo-text-case-converter.camelCase`
- `ngabo-text-case-converter.pascalCase`
- `ngabo-text-case-converter.snakeCase`
- `ngabo-text-case-converter.kebabCase`
- `ngabo-text-case-converter.constantCase`

## Technologies Used

- TypeScript
- Visual Studio Code Extension API
- Node.js
- npm

## Author

**Ngabo Daniel**

Software Developer | Web Developer | AI & ML Enthusiast

- Portfolio: https://ngabodaniel.netlify.app
- LinkedIn: https://www.linkedin.com/in/ngabo-daniel-3543003b3/

## Feedback and Contributions

Suggestions, bug reports, and contributions are welcome.

## Release Notes

### 0.0.1

Initial release featuring:

- Seven text conversion formats.
- Right-click context menu integration.
- Keyboard shortcut support.
- Automatic selected-text replacement.

---

**Developed by Ngabo Daniel | Danidev**