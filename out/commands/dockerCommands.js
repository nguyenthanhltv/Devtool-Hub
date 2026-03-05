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
exports.DockerCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class DockerCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async build() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Starting Docker build...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Docker path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`Docker path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Docker Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} build -t formflow-api . 2>&1`);
        this.outputChannel.log('Docker build started in terminal');
    }
    async up() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Starting Docker containers...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Docker path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`Docker path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Docker Up');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose up -d 2>&1`);
        this.outputChannel.log('Docker containers started');
    }
    async down() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Stopping Docker containers...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Docker path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`Docker path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Docker Down');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose down 2>&1`);
        this.outputChannel.log('Docker containers stopped');
    }
    async logs() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Showing Docker logs...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Docker path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Docker Logs');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose logs -f 2>&1`);
        this.outputChannel.log('Docker logs shown');
    }
}
exports.DockerCommands = DockerCommands;
//# sourceMappingURL=dockerCommands.js.map