import * as vscode from 'vscode';
export declare class OutputChannelService {
    private channel;
    private logBuffer;
    constructor(channelName: string);
    getChannel(): vscode.OutputChannel;
    log(message: string): void;
    show(): void;
    clear(): void;
    getLogBuffer(): string[];
}
