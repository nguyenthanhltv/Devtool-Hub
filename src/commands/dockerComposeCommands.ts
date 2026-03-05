import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';

export class DockerComposeCommands {
    constructor(
        private readonly outputChannel: OutputChannelService,
        private readonly configService: ConfigurationService
    ) {}

    async up(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Starting Docker Compose...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const terminal = vscode.window.createTerminal('Docker Compose Up');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose up -d 2>&1`);
        this.outputChannel.log('Docker Compose started');
    }

    async down(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Stopping Docker Compose...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const terminal = vscode.window.createTerminal('Docker Compose Down');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose down 2>&1`);
        this.outputChannel.log('Docker Compose stopped');
    }

    async restart(): Promise<void> {
        await this.down();
        await this.up();
    }

    async logs(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Showing Docker Compose logs...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const terminal = vscode.window.createTerminal('Docker Compose Logs');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose logs -f 2>&1`);
    }

    async build(): Promise<void> {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();

        this.outputChannel.log('Building Docker Compose images...');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) return;

        const terminal = vscode.window.createTerminal('Docker Compose Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose build 2>&1`);
        this.outputChannel.log('Docker Compose build started');
    }
}
