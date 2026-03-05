import { OutputChannelService } from '../services/outputChannelService';
export declare class GitCommands {
    private outputChannel;
    constructor(outputChannel: OutputChannelService);
    status(): Promise<void>;
    pull(): Promise<void>;
    push(): Promise<void>;
    fetch(): Promise<void>;
    checkout(branchName?: string): Promise<void>;
    getBranches(): Promise<string[]>;
    addAll(): Promise<void>;
    commit(message?: string): Promise<void>;
    viewDiff(): Promise<void>;
    viewLog(): Promise<void>;
    createBranch(): Promise<void>;
    merge(branchName?: string): Promise<void>;
    stash(): Promise<void>;
    stashPop(): Promise<void>;
}
