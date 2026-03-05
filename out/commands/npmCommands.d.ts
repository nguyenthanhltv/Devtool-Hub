import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export declare class NpmCommands {
    private readonly outputChannel;
    private readonly configService;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    installDependencies(): Promise<void>;
    updatePackages(): Promise<void>;
    checkOutdated(): Promise<void>;
    runScript(scriptName: string): Promise<void>;
    auditPackages(): Promise<void>;
    cleanInstall(): Promise<void>;
    listScripts(): Promise<void>;
}
