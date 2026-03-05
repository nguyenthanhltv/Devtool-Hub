import * as vscode from 'vscode';

export class OutputChannelService {
    private channel: vscode.OutputChannel;
    private logBuffer: string[] = [];

    constructor(channelName: string) {
        this.channel = vscode.window.createOutputChannel(channelName);
    }

    getChannel(): vscode.OutputChannel {
        return this.channel;
    }

    log(message: string): void {
        const timestamp = new Date().toLocaleTimeString();
        const formattedMessage = `[${timestamp}] ${message}`;
        this.logBuffer.push(formattedMessage);
        this.channel.appendLine(formattedMessage);
    }

    show(): void {
        this.channel.show();
    }

    clear(): void {
        this.channel.clear();
        this.logBuffer = [];
    }

    getLogBuffer(): string[] {
        return [...this.logBuffer];
    }
}
