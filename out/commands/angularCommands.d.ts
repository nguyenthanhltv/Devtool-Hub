import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class AngularCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    build(): Promise<void>;
    serve(): Promise<void>;
    installDependencies(): Promise<void>;
}
