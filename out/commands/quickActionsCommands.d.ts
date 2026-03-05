import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class QuickActionsCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    buildAll(): Promise<void>;
    private buildSpa;
    private buildApi;
    startAll(): Promise<void>;
    private startDocker;
    private startSpa;
    stopAll(): Promise<void>;
    restartAll(): Promise<void>;
    checkHealth(): Promise<void>;
}
