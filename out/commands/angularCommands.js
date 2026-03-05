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
exports.AngularCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class AngularCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
    }
    async build() {
        const angularPath = this.configService.getAngularPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('Starting Angular build...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, angularPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Angular path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`Angular path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Angular Build');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} run build 2>&1 || npx ng build --progress=false`);
        this.outputChannel.log('Angular build started in terminal');
    }
    async serve() {
        const angularPath = this.configService.getAngularPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('Starting Angular dev server...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            vscode.window.showErrorMessage('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, angularPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Angular path not found: ${fullPath}`);
            vscode.window.showErrorMessage(`Angular path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Angular Serve');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} run start 2>&1 || npx ng serve --host 0.0.0.0 --port 4200`);
        this.outputChannel.log('Angular dev server started in terminal');
    }
    async installDependencies() {
        const angularPath = this.configService.getAngularPath();
        const nodePath = this.configService.getNodePath();
        this.outputChannel.log('Installing Angular dependencies...');
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            return;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, angularPath);
        if (!fs.existsSync(fullPath)) {
            this.outputChannel.log(`Angular path not found: ${fullPath}`);
            return;
        }
        const terminal = vscode.window.createTerminal('Angular Install');
        this.outputChannel.show();
        terminal.show();
        terminal.sendText(`cd "${fullPath}" && ${nodePath} install 2>&1`);
        this.outputChannel.log('Angular dependencies installation started');
    }
}
exports.AngularCommands = AngularCommands;
//# sourceMappingURL=angularCommands.js.map