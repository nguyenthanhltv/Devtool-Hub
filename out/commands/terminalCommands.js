"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TerminalCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
class TerminalCommands {
    constructor(outputChannel) {
        this.outputChannel = outputChannel;
    }
    async openTerminalAtPath(customPath) {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        const targetPath = customPath || (workspaceFolder?.uri.fsPath ?? '');
        if (!targetPath)
            return;
        const terminal = vscode.window.createTerminal('DevTools Terminal');
        terminal.show();
        terminal.sendText(`cd "${targetPath}"`);
        this.outputChannel.log(`Terminal opened at: ${targetPath}`);
    }
    async runCommand(command, cwd) {
        const terminal = vscode.window.createTerminal('Command');
        terminal.show();
        if (cwd) {
            terminal.sendText(`cd "${cwd}" && ${command}`);
        }
        else {
            terminal.sendText(command);
        }
        this.outputChannel.log(`Ran: ${command}`);
    }
    async openInExplorer() {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        await vscode.commands.executeCommand('revealFileInOS', workspaceFolder.uri);
        this.outputChannel.log('Opened in file explorer');
    }
    async openPackageJson() {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const packageJsonPath = path.join(workspaceFolder.uri.fsPath, 'package.json');
        const uri = vscode.Uri.file(packageJsonPath);
        if (await vscode.workspace.fs.stat(uri).then(() => true, () => false)) {
            await vscode.window.showTextDocument(uri);
        }
        else {
            vscode.window.showWarningMessage('package.json not found');
        }
    }
    async openCsproj() {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        // Find .csproj files
        const csprojFiles = await vscode.workspace.findFiles('**/*.csproj', '**/node_modules/**');
        if (csprojFiles.length > 0) {
            await vscode.window.showTextDocument(csprojFiles[0]);
        }
        else {
            vscode.window.showWarningMessage('No .csproj files found');
        }
    }
    async clearTerminal() {
        const terminals = vscode.window.terminals;
        terminals.forEach(t => {
            if (t.name === 'DevTools Terminal' || t.name === 'Command') {
                t.sendText('clear');
            }
        });
    }
    async killAllTerminals() {
        vscode.window.terminals.forEach(t => t.dispose());
        this.outputChannel.log('All terminals closed');
    }
}
exports.TerminalCommands = TerminalCommands;
//# sourceMappingURL=terminalCommands.js.map