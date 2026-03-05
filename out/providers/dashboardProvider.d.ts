import * as vscode from 'vscode';
import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class DashboardProvider implements vscode.WebviewViewProvider {
    private readonly context;
    private readonly configService;
    private readonly outputChannel;
    private view?;
    private activeTab;
    private envCommands;
    private envFiles;
    constructor(context: vscode.ExtensionContext, configService: ConfigurationService, outputChannel: OutputChannelService);
    loadEnvFiles(): Promise<void>;
    resolveWebviewView(webviewView: vscode.WebviewView, _context: vscode.WebviewViewResolveContext, _token: vscode.CancellationToken): void | Thenable<void>;
    refresh(): void;
    private handleMessage;
    private getEnvFilesHtml;
    private getGitCheatSheet;
    private getSupportSection;
    private getHtmlContent;
}
