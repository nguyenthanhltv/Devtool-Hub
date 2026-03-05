import * as vscode from 'vscode';
import * as path from 'path';
import { OutputChannelService } from '../services/outputChannelService';

export class TerminalCommands {
    private outputChannel: OutputChannelService;

    constructor(outputChannel: OutputChannelService) {
        this.outputChannel = outputChannel;
    }

    async openTerminalAtPath(customPath?: string): Promise<void> {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        const targetPath = customPath || (workspaceFolder?.uri.fsPath ?? '');
        
        if (!targetPath) return;
        
        const terminal = vscode.window.createTerminal('DevTools Terminal');
        terminal.show();
        terminal.sendText(`cd "${targetPath}"`);
        this.outputChannel.log(`Terminal opened at: ${targetPath}`);
    }

    async runCommand(command: string, cwd?: string): Promise<void> {
        const terminal = vscode.window.createTerminal('Command');
        terminal.show();
        
        if (cwd) {
            terminal.sendText(`cd "${cwd}" && ${command}`);
        } else {
            terminal.sendText(command);
        }
        
        this.outputChannel.log(`Ran: ${command}`);
    }

    async openInExplorer(): Promise<void> {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        await vscode.commands.executeCommand('revealFileInOS', workspaceFolder.uri);
        this.outputChannel.log('Opened in file explorer');
    }

    async openPackageJson(): Promise<void> {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const packageJsonPath = path.join(workspaceFolder.uri.fsPath, 'package.json');
        const uri = vscode.Uri.file(packageJsonPath);
        
        if (await vscode.workspace.fs.stat(uri).then(() => true, () => false)) {
            await vscode.window.showTextDocument(uri);
        } else {
            vscode.window.showWarningMessage('package.json not found');
        }
    }

    async openCsproj(): Promise<void> {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        // Find .csproj files
        const csprojFiles = await vscode.workspace.findFiles('**/*.csproj', '**/node_modules/**');
        
        if (csprojFiles.length > 0) {
            await vscode.window.showTextDocument(csprojFiles[0]);
        } else {
            vscode.window.showWarningMessage('No .csproj files found');
        }
    }

    async clearTerminal(): Promise<void> {
        const terminals = vscode.window.terminals;
        terminals.forEach(t => {
            if (t.name === 'DevTools Terminal' || t.name === 'Command') {
                t.sendText('clear');
            }
        });
    }

    async killAllTerminals(): Promise<void> {
        vscode.window.terminals.forEach(t => t.dispose());
        this.outputChannel.log('All terminals closed');
    }
}
