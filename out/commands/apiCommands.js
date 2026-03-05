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
exports.ApiCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class ApiCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async build() {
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
    async publish() {
        const apiPath = this.configService.getApiPath();
        const dotnetPath = this.configService.getDotnetPath();
        this.outputChannel.log('Publishing API...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, apiPath);
        if (!fs.existsSync(fullPath))
            return;
        const publishPath = path.join(fullPath, 'publish');
        const terminal = vscode.window.createTerminal('API Publish');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dotnetPath} publish --configuration Release --output "${publishPath}" 2>&1`);
        this.outputChannel.log(`API publish output: ${publishPath}`);
    }
    async buildDocker() {
        const dockerPath = this.configService.getDockerPath();
        const dockerExecutable = this.configService.getDockerExecutable();
        this.outputChannel.log('Building API Docker image...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder)
            return;
        const fullPath = path.join(workspaceFolder.uri.fsPath, dockerPath);
        if (!fs.existsSync(fullPath))
            return;
        const tag = this.configService.getApiDockerTag();
        const terminal = vscode.window.createTerminal('API Docker Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${dockerExecutable} build -t ${tag} -f Dockerfile . 2>&1`);
        this.outputChannel.log(`API Docker image: ${tag}`);
    }
    async pushDocker() {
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
exports.ApiCommands = ApiCommands;
//# sourceMappingURL=apiCommands.js.map