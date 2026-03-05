import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class DockerComposeCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    up(): Promise<void>;
    down(): Promise<void>;
    restart(): Promise<void>;
    logs(): Promise<void>;
    build(): Promise<void>;
}
