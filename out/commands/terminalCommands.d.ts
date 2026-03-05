import { OutputChannelService } from '../services/outputChannelService';
export declare class TerminalCommands {
    private outputChannel;
    constructor(outputChannel: OutputChannelService);
    openTerminalAtPath(customPath?: string): Promise<void>;
    runCommand(command: string, cwd?: string): Promise<void>;
    openInExplorer(): Promise<void>;
    openPackageJson(): Promise<void>;
    openCsproj(): Promise<void>;
    clearTerminal(): Promise<void>;
    killAllTerminals(): Promise<void>;
}
