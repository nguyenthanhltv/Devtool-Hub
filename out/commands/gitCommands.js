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
exports.GitCommands = void 0;
const vscode = __importStar(require("vscode"));
class GitCommands {
    constructor(outputChannel) {
        this.outputChannel = outputChannel;
    }
    async status() {
        const terminal = vscode.window.createTerminal('Git Status');
        terminal.show();
        terminal.sendText('git status');
        this.outputChannel.log('Git status requested');
    }
    async pull() {
        const terminal = vscode.window.createTerminal('Git Pull');
        terminal.show();
        terminal.sendText('git pull');
        this.outputChannel.log('Git pull requested');
    }
    async push() {
        const terminal = vscode.window.createTerminal('Git Push');
        terminal.show();
        terminal.sendText('git push');
        this.outputChannel.log('Git push requested');
    }
    async fetch() {
        const terminal = vscode.window.createTerminal('Git Fetch');
        terminal.show();
        terminal.sendText('git fetch');
        this.outputChannel.log('Git fetch requested');
    }
    async checkout(branchName) {
        if (branchName) {
            const terminal = vscode.window.createTerminal('Git Checkout');
            terminal.show();
            terminal.sendText(`git checkout ${branchName}`);
            this.outputChannel.log(`Git checkout: ${branchName}`);
        }
        else {
            // Show branch picker
            const terminal = vscode.window.createTerminal('Git Branches');
            terminal.show();
            terminal.sendText('git branch -a');
        }
    }
    async getBranches() {
        const terminal = vscode.window.createTerminal('Git Branches List');
        const branches = [];
        terminal.show();
        terminal.sendText('git branch -a');
        return branches;
    }
    async addAll() {
        const terminal = vscode.window.createTerminal('Git Add');
        terminal.show();
        terminal.sendText('git add .');
        this.outputChannel.log('Git add all files requested');
    }
    async commit(message) {
        const terminal = vscode.window.createTerminal('Git Commit');
        terminal.show();
        if (message) {
            terminal.sendText(`git commit -m "${message}"`);
            this.outputChannel.log(`Git commit: ${message}`);
        }
        else {
            const msg = await vscode.window.showInputBox({
                prompt: 'Enter commit message',
                ignoreFocusOut: true
            });
            if (msg) {
                terminal.sendText(`git commit -m "${msg}"`);
            }
        }
    }
    async viewDiff() {
        const terminal = vscode.window.createTerminal('Git Diff');
        terminal.show();
        terminal.sendText('git diff --stat');
        this.outputChannel.log('Git diff requested');
    }
    async viewLog() {
        const terminal = vscode.window.createTerminal('Git Log');
        terminal.show();
        terminal.sendText('git log --oneline -10');
        this.outputChannel.log('Git log requested');
    }
    async createBranch() {
        const branchName = await vscode.window.showInputBox({
            prompt: 'Enter new branch name',
            ignoreFocusOut: true
        });
        if (branchName) {
            const terminal = vscode.window.createTerminal('Git Create Branch');
            terminal.show();
            terminal.sendText(`git checkout -b ${branchName}`);
            this.outputChannel.log(`Created branch: ${branchName}`);
        }
    }
    async merge(branchName) {
        const terminal = vscode.window.createTerminal('Git Merge');
        terminal.show();
        if (branchName) {
            terminal.sendText(`git merge ${branchName}`);
            this.outputChannel.log(`Merged: ${branchName}`);
        }
        else {
            terminal.sendText('git merge');
        }
    }
    async stash() {
        const terminal = vscode.window.createTerminal('Git Stash');
        terminal.show();
        terminal.sendText('git stash');
        this.outputChannel.log('Git stash requested');
    }
    async stashPop() {
        const terminal = vscode.window.createTerminal('Git Stash Pop');
        terminal.show();
        terminal.sendText('git stash pop');
        this.outputChannel.log('Git stash pop requested');
    }
}
exports.GitCommands = GitCommands;
//# sourceMappingURL=gitCommands.js.map