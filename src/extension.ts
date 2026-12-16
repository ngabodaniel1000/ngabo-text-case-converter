
import * as vscode from 'vscode';

// STEP 1: Extract individual words from text
function getWords(text: string): string[] {

    // Separate camelCase and PascalCase words
    const separated = text
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');

    // Extract words and numbers
    return separated.match(/[a-zA-Z0-9]+/g) || [];
}

// STEP 2: Convert text into the requested format
function convertCase(text: string, type: string): string {

    const words = getWords(text);

    switch (type) {

        case 'uppercase':
            return text.toUpperCase();

        case 'lowercase':
            return text.toLowerCase();

        case 'camelCase':
            return words
                .map((word, index) =>
                    index === 0
                        ? word.toLowerCase()
                        : word.charAt(0).toUpperCase() +
                          word.slice(1).toLowerCase()
                )
                .join('');

        case 'pascalCase':
            return words
                .map(word =>
                    word.charAt(0).toUpperCase() +
                    word.slice(1).toLowerCase()
                )
                .join('');

        case 'snakeCase':
            return words
                .map(word => word.toLowerCase())
                .join('_');

        case 'kebabCase':
            return words
                .map(word => word.toLowerCase())
                .join('-');

        case 'constantCase':
            return words
                .map(word => word.toUpperCase())
                .join('_');

        default:
            return text;
    }
}

// STEP 3: Register a conversion command
function registerConverter(
    context: vscode.ExtensionContext,
    command: string,
    type: string
) {

    const disposable = vscode.commands.registerCommand(
        command,
        async () => {

            // Get the currently active editor
            const editor = vscode.window.activeTextEditor;

            // Check whether a file is open
            if (!editor) {
                vscode.window.showWarningMessage(
                    'Please open a file first.'
                );
                return;
            }

            // Get selected text
            const selection = editor.selection;

            // Check whether text is selected
            if (selection.isEmpty) {
                vscode.window.showWarningMessage(
                    'Please select some text first.'
                );
                return;
            }

            const selectedText = editor.document.getText(selection);

            // Convert the selected text
            const convertedText = convertCase(selectedText, type);

            // Replace the original text
            const success = await editor.edit(editBuilder => {

                editBuilder.replace(
                    selection,
                    convertedText
                );

            });

            // Display the result
            if (success) {
                vscode.window.setStatusBarMessage(
                    `Text converted to ${type}!`,
                    3000
                );
            } else {
                vscode.window.showErrorMessage(
                    'Could not convert the selected text.'
                );
            }

        }
    );

    // Register the command for proper cleanup
    context.subscriptions.push(disposable);
}

// STEP 4: Activate the extension
export function activate(context: vscode.ExtensionContext) {

    console.log('Ngabo Text Case Converter is now active!');

    registerConverter(
        context,
        'ngabo-text-case-converter.uppercase',
        'uppercase'
    );

    registerConverter(
        context,
        'ngabo-text-case-converter.lowercase',
        'lowercase'
    );

    registerConverter(
        context,
        'ngabo-text-case-converter.camelCase',
        'camelCase'
    );

    registerConverter(
        context,
        'ngabo-text-case-converter.pascalCase',
        'pascalCase'
    );

    registerConverter(
        context,
        'ngabo-text-case-converter.snakeCase',
        'snakeCase'
    );

    registerConverter(
        context,
        'ngabo-text-case-converter.kebabCase',
        'kebabCase'
    );

    registerConverter(
        context,
        'ngabo-text-case-converter.constantCase',
        'constantCase'
    );

}

// STEP 5: Deactivate the extension
export function deactivate() {}
