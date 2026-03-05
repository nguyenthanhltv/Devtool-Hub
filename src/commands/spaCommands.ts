import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';

export class SpaCommands {
    constructor(
        private readonly outputChannel: OutputChannelService,
        private readonly configService: ConfigurationService
    ) {}

    async build(): Promise<void> {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();

        this.outputChannel.log('Building SPA...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }

        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`SPA path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`SPA path not found: ${fullPath}`);
            return;
        }

        const terminal = vscode.window.createTerminal('SPA Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} run build 2>&1 || npx ng build --progress=false`);
        this.outputChannel.log('SPA build started');
    }

    async serve(): Promise<void> {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();

        this.outputChannel.log('Starting SPA dev server...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath)) return;

        const terminal = vscode.window.createTerminal('SPA Serve');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} run start 2>&1 || npx ng serve --host 0.0.0.0 --port 4200`);
        this.outputChannel.log('SPA dev server started');
    }

    async buildDocker(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Building SPA Docker image...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const tag = this.configService.getSpaDockerTag();

        const terminal = vscode.window.createTerminal('SPA Docker Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} build -t ${tag} -f Dockerfile.spa . 2>&1`);
        this.outputChannel.log(`SPA Docker image: ${tag}`);
    }

    async pushDocker(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Pushing SPA Docker image...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const tag = this.configService.getSpaDockerTag();

        const terminal = vscode.window.createTerminal('SPA Docker Push');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`${dockerExecutable} push ${tag} 2>&1`);
        this.outputChannel.log(`Pushed: ${tag}`);
    }
}
