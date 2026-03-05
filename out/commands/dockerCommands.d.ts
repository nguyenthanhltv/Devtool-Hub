import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class DockerCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    build(): Promise<void>;
    up(): Promise<void>;
    down(): Promise<void>;
    logs(): Promise<void>;
}
