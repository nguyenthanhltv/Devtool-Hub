import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class ApiCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    build(): Promise<void>;
    publish(): Promise<void>;
    buildDocker(): Promise<void>;
    pushDocker(): Promise<void>;
}
