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
exports.QuickActionsCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class QuickActionsCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async buildAll() {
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
    async buildSpa(basePath) {
        const spaPath = path.join(basePath, this.configService.getSpaPath());
        const nodePath = this.configService.getNodePath();
        if (fs.existsSync(spaPath)) {
            this.outputChannel.log('Building SPA...');
            const terminal = vscode.window.createTerminal('SPA Build');
            terminal.show();
            terminal.sendText(`cd "${spaPath}" && ${nodePath} run build 2>&1 || npx ng build --progress=false`);
        }
        else {
            this.outputChannel.log('SPA path not found, skipping...');
        }
    }
    async buildApi(basePath) {
        const apiPath = path.join(basePath, this.configService.getApiPath());
        const dotnetPath = this.configService.getDotnetPath();
        if (fs.existsSync(apiPath)) {
            this.outputChannel.log('Building API...');
            const terminal = vscode.window.createTerminal('API Build');
            terminal.show();
            terminal.sendText(`cd "${apiPath}" && ${dotnetPath} build --configuration Release`);
        }
        else {
            this.outputChannel.log('API path not found, skipping...');
        }
    }
    async startAll() {
        this.outputChannel.log('🚀 Starting all services...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const basePath = workspaceFolder.uri.fsPath;
        // Start Docker Compose
        await this.startDocker(basePath);
        // Start SPA dev server
        await this.startSpa(basePath);
        this.outputChannel.log('✅ All services started!');
    }
    async startDocker(basePath) {
        const dockerPath = path.join(basePath, this.configService.getDockerPath());
        const dockerExecutable = this.configService.getDockerExecutable();
        if (fs.existsSync(dockerPath)) {
            const terminal = vscode.window.createTerminal('Docker Compose');
            terminal.show();
            terminal.sendText(`cd "${dockerPath}" && ${dockerExecutable} compose up -d`);
        }
    }
    async startSpa(basePath) {
        const spaPath = path.join(basePath, this.configService.getSpaPath());
        const nodePath = this.configService.getNodePath();
        if (fs.existsSync(spaPath)) {
            const terminal = vscode.window.createTerminal('SPA Serve');
            terminal.show();
            terminal.sendText(`cd "${spaPath}" && ${nodePath} run start 2>&1 || npx ng serve --host 0.0.0.0 --port 4200`);
        }
    }
    async stopAll() {
        this.outputChannel.log('🛑 Stopping all services...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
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
    async restartAll() {
        await this.stopAll();
        await new Promise(resolve => setTimeout(resolve, 1000));
        await this.startAll();
    }
    async checkHealth() {
        this.outputChannel.log('🔍 Checking services health...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const basePath = workspaceFolder.uri.fsPath;
        const results = [];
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
exports.QuickActionsCommands = QuickActionsCommands;
//# sourceMappingURL=quickActionsCommands.js.map