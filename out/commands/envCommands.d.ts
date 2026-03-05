import { ConfigurationService } from '../services/configurationService';
import { OutputChannelService } from '../services/outputChannelService';
export interface EnvFile {
    name: string;
    path: string;
    variables: EnvVariable[];
}
export interface EnvVariable {
    key: string;
    value: string;
    comment?: string;
}
export declare class EnvCommands {
    private readonly outputChannel;
    private readonly configService;
    private envFiles;
    constructor(outputChannel: OutputChannelService, configService: ConfigurationService);
    getEnvFiles(): Promise<EnvFile[]>;
    parseEnvFile(filePath: string): Promise<EnvVariable[]>;
    saveEnvFile(filePath: string, variables: EnvVariable[]): Promise<boolean>;
    createEnvFile(name: string, template: 'empty' | 'node' | 'dotnet'): Promise<string | null>;
    addVariable(filePath: string, key: string, value: string): Promise<boolean>;
    updateVariable(filePath: string, key: string, newValue: string): Promise<boolean>;
    deleteVariable(filePath: string, key: string): Promise<boolean>;
    copyValue(key: string): Promise<void>;
    openInEditor(filePath: string): Promise<void>;
    createFromTemplate(): Promise<void>;
}
