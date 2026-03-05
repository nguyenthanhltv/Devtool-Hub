import * as vscode from 'vscode';
import { OutputChannelService } from '../services/outputChannelService';

export class GitCommands {
    private outputChannel: OutputChannelService;

    constructor(outputChannel: OutputChannelService) {
        this.outputChannel = outputChannel;
    }

    async status(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Status');
        terminal.show();
        terminal.sendText('git status');
        this.outputChannel.log('Git status requested');
    }

    async pull(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Pull');
        terminal.show();
        terminal.sendText('git pull');
        this.outputChannel.log('Git pull requested');
    }

    async push(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Push');
        terminal.show();
        terminal.sendText('git push');
        this.outputChannel.log('Git push requested');
    }

    async fetch(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Fetch');
        terminal.show();
        terminal.sendText('git fetch');
        this.outputChannel.log('Git fetch requested');
    }

    async checkout(branchName?: string): Promise<void> {
        if (branchName) {
            const terminal = vscode.window.createTerminal('Git Checkout');
            terminal.show();
            terminal.sendText(`git checkout ${branchName}`);
            this.outputChannel.log(`Git checkout: ${branchName}`);
        } else {
            // Show branch picker
            const terminal = vscode.window.createTerminal('Git Branches');
            terminal.show();
            terminal.sendText('git branch -a');
        }
    }

    async getBranches(): Promise<string[]> {
        const terminal = vscode.window.createTerminal('Git Branches List');
        const branches: string[] = [];
        
        terminal.show();
        terminal.sendText('git branch -a');
        
        return branches;
    }

    async addAll(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Add');
        terminal.show();
        terminal.sendText('git add .');
        this.outputChannel.log('Git add all files requested');
    }

    async commit(message?: string): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Commit');
        terminal.show();
        
        if (message) {
            terminal.sendText(`git commit -m "${message}"`);
            this.outputChannel.log(`Git commit: ${message}`);
        } else {
            const msg = await vscode.window.showInputBox({
                prompt: 'Enter commit message',
                ignoreFocusOut: true
            });
            if (msg) {
                terminal.sendText(`git commit -m "${msg}"`);
            }
        }
    }

    async viewDiff(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Diff');
        terminal.show();
        terminal.sendText('git diff --stat');
        this.outputChannel.log('Git diff requested');
    }

    async viewLog(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Log');
        terminal.show();
        terminal.sendText('git log --oneline -10');
        this.outputChannel.log('Git log requested');
    }

    async createBranch(): Promise<void> {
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

    async merge(branchName?: string): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Merge');
        terminal.show();
        
        if (branchName) {
            terminal.sendText(`git merge ${branchName}`);
            this.outputChannel.log(`Merged: ${branchName}`);
        } else {
            terminal.sendText('git merge');
        }
    }

    async stash(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Stash');
        terminal.show();
        terminal.sendText('git stash');
        this.outputChannel.log('Git stash requested');
    }

    async stashPop(): Promise<void> {
        const terminal = vscode.window.createTerminal('Git Stash Pop');
        terminal.show();
        terminal.sendText('git stash pop');
        this.outputChannel.log('Git stash pop requested');
    }
}
