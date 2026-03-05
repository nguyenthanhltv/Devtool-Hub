import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class SpaCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    build(): Promise<void>;
    serve(): Promise<void>;
    buildDocker(): Promise<void>;
    pushDocker(): Promise<void>;
}
