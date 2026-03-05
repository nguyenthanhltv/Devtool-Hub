import { OutputChannelService } from '../services/outputChannelService';
export declare class DbCommands {
    private outputChannel;
    constructor(outputChannel: OutputChannelService);
    runMigrations(): Promise<void>;
    addMigration(name?: string): Promise<void>;
    updateDatabase(): Promise<void>;
    seedDatabase(): Promise<void>;
    viewSchema(): Promise<void>;
    runQuery(): Promise<void>;
    connectToDb(): Promise<void>;
    backupDatabase(): Promise<void>;
    restoreDatabase(): Promise<void>;
}
