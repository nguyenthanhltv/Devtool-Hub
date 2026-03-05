import * as vscode from 'vscode';
import { ConfigurationService } from '../services/configurationService';
export interface ProjectNode {
    label: string;
    type: 'angular' | 'api' | 'docker' | 'status';
    status?: 'running' | 'stopped' | 'building' | 'error';
    description?: string;
    collapsibleState?: vscode.TreeItemCollapsibleState;
    command?: vscode.Command;
}
export declare class ProjectTreeProvider implements vscode.TreeDataProvider<ProjectNode> {
    private configService;
    private _onDidChangeTreeData;
    readonly onDidChangeTreeData: vscode.Event<ProjectNode | undefined>;
    constructor(configService: ConfigurationService);
    getTreeItem(element: ProjectNode): vscode.TreeItem;
    getChildren(element?: ProjectNode): ProjectNode[];
    private getRootNodes;
    private getChildNodes;
    private getIconForType;
    private getIconForStatus;
    refresh(): void;
}
