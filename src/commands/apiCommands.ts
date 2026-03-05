import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';

export class ApiCommands {
    constructor(
        private readonly outputChannel: OutputChannelService,
        private readonly configService: ConfigurationService
    ) {}

    async build(): Promise<void> {
        const apiPath = this.configService.getApiPath();
        const dotnetPath = this.configService.getDotnetPath();

        this.outputChannel.log('Building API...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }

        const fullPath = path.join(workspaceFolder.uri.fsPath, apiPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`API path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`API path not found: ${fullPath}`);
            return;
        }

        const terminal = vscode.window.createTerminal('API Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dotnetPath} build --configuration Release 2>&1`);
        this.outputChannel.log('API build started');
    }

    async publish(): Promise<void> {
        const apiPath = this.configService.getApiPath();
        const dotnetPath = this.configService.getDotnetPath();

        this.outputChannel.log('Publishing API...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, apiPath);
        if (!fs.existsSync(fullPath)) return;

        const publishPath = path.join(fullPath, 'publish');

        const terminal = vscode.window.createTerminal('API Publish');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dotnetPath} publish --configuration Release --output "${publishPath}" 2>&1`);
        this.outputChannel.log(`API publish output: ${publishPath}`);
    }

    async buildDocker(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Building API Docker image...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const tag = this.configService.getApiDockerTag();

        const terminal = vscode.window.createTerminal('API Docker Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} build -t ${tag} -f Dockerfile . 2>&1`);
        this.outputChannel.log(`API Docker image: ${tag}`);
    }

    async pushDocker(): Promise<void> {
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Pushing API Docker image...');

        const tag = this.configService.getApiDockerTag();

        const terminal = vscode.window.createTerminal('API Docker Push');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`${dockerExecutable} push ${tag} 2>&1`);
        this.outputChannel.log(`Pushed: ${tag}`);
    }
}
