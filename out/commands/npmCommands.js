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
exports.NpmCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class NpmCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async installDependencies() {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('📦 Installing dependencies...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`SPA path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('NPM Install');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} install`);
        this.outputChannel.log('Installing dependencies...');
    }
    async updatePackages() {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('⬆️ Updating packages...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('NPM Update');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} update`);
        this.outputChannel.log('Updating packages...');
    }
    async checkOutdated() {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('🔍 Checking outdated packages...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('NPM Outdated');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} outdated`);
        this.outputChannel.log('Checking outdated packages...');
    }
    async runScript(scriptName) {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log(`Running npm script: ${scriptName}...`);
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal(`NPM: ${scriptName}`);
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} run ${scriptName}`);
        this.outputChannel.log(`Running script: ${scriptName}`);
    }
    async auditPackages() {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('🛡️ Auditing packages for vulnerabilities...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('NPM Audit');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} audit`);
        this.outputChannel.log('Auditing packages...');
    }
    async cleanInstall() {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('🧹 Clean install (removing node_modules)...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('NPM Clean Install');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && rm -rf node_modules package-lock.json && ${nodePath} install`);
        this.outputChannel.log('Clean install completed!');
    }
    async listScripts() {
        const packageJsonPath = path.join(vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '', this.configService.getSpaPath(), 'package.json');
        if (!fs.existsSync(packageJsonPath)) {
            this.outputChannel.log('package.json not found');
            return;
        }
        try {
            const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
            const scripts = packageJson.scripts || {};
            const scriptList = Object.entries(scripts)
                .map(([name, command]) => `${name}: ${command}`)
                .join('\n');
            this.outputChannel.log('📜 Available npm scripts:');
            this.outputChannel.log(scriptList);
            // Show quick pick to run a script
            const scriptNames = Object.keys(scripts);
            vscode.window.showQuickPick(scriptNames).then(selected => {
                if (selected) {
                    this.runScript(selected);
                }
            });
        }
        catch (error) {
            this.outputChannel.log('Error reading package.json');
        }
    }
}
exports.NpmCommands = NpmCommands;
//# sourceMappingURL=npmCommands.js.map