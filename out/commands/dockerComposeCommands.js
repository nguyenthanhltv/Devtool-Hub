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
exports.DockerComposeCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class DockerComposeCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async up() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Starting Docker Compose...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('Docker Compose Up');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose up -d 2>&1`);
        this.outputChannel.log('Docker Compose started');
    }
    async down() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Stopping Docker Compose...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('Docker Compose Down');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose down 2>&1`);
        this.outputChannel.log('Docker Compose stopped');
    }
    async restart() {
        await this.down();
        await this.up();
    }
    async logs() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Showing Docker Compose logs...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('Docker Compose Logs');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose logs -f 2>&1`);
    }
    async build() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Building Docker Compose images...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const terminal = vscode.window.createTerminal('Docker Compose Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} compose build 2>&1`);
        this.outputChannel.log('Docker Compose build started');
    }
}
exports.DockerComposeCommands = DockerComposeCommands;
//# sourceMappingURL=dockerComposeCommands.js.map