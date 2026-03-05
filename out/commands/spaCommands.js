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
exports.SpaCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class SpaCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async build() {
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
    async serve() {
        const spaPath = this.configService.getSpaPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('Starting SPA dev server...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, spaPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('SPA Serve');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} run start 2>&1 || npx ng serve --host 0.0.0.0 --port 4200`);
        this.outputChannel.log('SPA dev server started');
    }
    async buildDocker() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Building SPA Docker image...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const tag = this.configService.getSpaDockerTag();
        const terminal = vscode.window.createTerminal('SPA Docker Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} build -t ${tag} -f Dockerfile.spa . 2>&1`);
        this.outputChannel.log(`SPA Docker image: ${tag}`);
    }
    async pushDocker() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Pushing SPA Docker image...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const tag = this.configService.getSpaDockerTag();
        const terminal = vscode.window.createTerminal('SPA Docker Push');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`${dockerExecutable} push ${tag} 2>&1`);
        this.outputChannel.log(`Pushed: ${tag}`);
    }
}
exports.SpaCommands = SpaCommands;
//# sourceMappingURL=spaCommands.js.map