import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';

export class QuickActionsCommands {
    constructor(
        private readonly outputChannel: OutputChannelService,
        private readonly configService: ConfigurationService
    ) {}

    async buildAll(): Promise<void> {
        this.outputChannel.log('🔨 Building all projects...');
        
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            return;
        }

        const basePath = workspaceFolder.uri.fsPath;
        
        // Build SPA
        await this.buildSpa(basePath);
        
        // Build API
        await this.buildApi(basePath);
        
        this.outputChannel.log('✅ All projects built successfully!');
    }

    private async buildSpa(basePath: string): Promise<void> {
        const spaPath = path.join(basePath, this.configService.getSpaPath());
        const nodePath = this.configService.getNodePath();

        if (fs.existsSync(spaPath)) {
            this.outputChannel.log('Building SPA...');
            const terminal = vscode.window.createTerminal('SPA Build');
            terminal.show();
            terminal.sendText(`cd "${spaPath}" && ${nodePath} run build 2>&1 || npx ng build --progress=false`);
        } else {
            this.outputChannel.log('SPA path not found, skipping...');
        }
    }

    private async buildApi(basePath: string): Promise<void> {
        const apiPath = path.join(basePath, this.configService.getApiPath());
        const dotnetPath = this.configService.getDotnetPath();

        if (fs.existsSync(apiPath)) {
            this.outputChannel.log('Building API...');
            const terminal = vscode.window.createTerminal('API Build');
            terminal.show();
            terminal.sendText(`cd "${apiPath}" && ${dotnetPath} build --configuration Release`);
        } else {
            this.outputChannel.log('API path not found, skipping...');
        }
    }

    async startAll(): Promise<void> {
        this.outputChannel.log('🚀 Starting all services...');
        
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const basePath = workspaceFolder.uri.fsPath;

        // Start Docker Compose
        await this.startDocker(basePath);
        
        // Start SPA dev server
        await this.startSpa(basePath);
        
        this.outputChannel.log('✅ All services started!');
    }

    private async startDocker(basePath: string): Promise<void> {
        const dockerPath = path.join(basePath, this.configService.getDockerPath());
        const dockerExecutable = this.configService.getDockerExecutable();

        if (fs.existsSync(dockerPath)) {
            const terminal = vscode.window.createTerminal('Docker Compose');
            terminal.show();
            terminal.sendText(`cd "${dockerPath}" && ${dockerExecutable} compose up -d`);
        }
    }

    private async startSpa(basePath: string): Promise<void> {
        const spaPath = path.join(basePath, this.configService.getSpaPath());
        const nodePath = this.configService.getNodePath();

        if (fs.existsSync(spaPath)) {
            const terminal = vscode.window.createTerminal('SPA Serve');
            terminal.show();
            terminal.sendText(`cd "${spaPath}" && ${nodePath} run start 2>&1 || npx ng serve --host 0.0.0.0 --port 4200`);
        }
    }

    async stopAll(): Promise<void> {
        this.outputChannel.log('🛑 Stopping all services...');
        
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const basePath = workspaceFolder.uri.fsPath;
        const dockerPath = path.join(basePath, this.configService.getDockerPath());
        const dockerExecutable = this.configService.getDockerExecutable();

        if (fs.existsSync(dockerPath)) {
            const terminal = vscode.window.createTerminal('Docker Compose');
            terminal.show();
            terminal.sendText(`cd "${dockerPath}" && ${dockerExecutable} compose down`);
        }

        // Close all terminals
        vscode.window.terminals.forEach((terminal) => {
            if (terminal.name !== 'DevTools Hub') {
                terminal.dispose();
            }
        });

        this.outputChannel.log('✅ All services stopped!');
    }

    async restartAll(): Promise<void> {
        await this.stopAll();
        await new Promise(resolve => setTimeout(resolve, 1000));
        await this.startAll();
    }

    async checkHealth(): Promise<void> {
        this.outputChannel.log('🔍 Checking services health...');
        
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) return;

        const basePath = workspaceFolder.uri.fsPath;
        const results: string[] = [];

        // Check SPA
        const spaPath = path.join(basePath, this.configService.getSpaPath());
        results.push(`SPA: ${fs.existsSync(spaPath) ? '✅ Found' : '❌ Not found'}`);

        // Check API
        const apiPath = path.join(basePath, this.configService.getApiPath());
        results.push(`API: ${fs.existsSync(apiPath) ? '✅ Found' : '❌ Not found'}`);

        // Check Docker
        const dockerPath = path.join(basePath, this.configService.getDockerPath());
        results.push(`Docker: ${fs.existsSync(dockerPath) ? '✅ Found' : '❌ Not found'}`);

        // Display results
        this.outputChannel.log('Health Check Results:');
        results.forEach(result => this.outputChannel.log(result));
        
        vscode.window.showInformationMessage('Health check completed! Check output channel for details.');
    }
}
