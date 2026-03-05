import * as vscode from 'vscode';

export class ConfigurationService {
    private readonly configSection = 'devtools';

    getSpaPath(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('spaPath') || './FormFlow-SPA';
    }

    getApiPath(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('apiPath') || './FormFlow-API';
    }

    getDockerPath(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('dockerPath') || './FormFlow-API';
    }

    getNodePath(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('nodePath') || 'node';
    }

    getDotnetPath(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('dotnetPath') || 'dotnet';
    }

    getDockerExecutable(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('dockerPathExecutable') || 'docker';
    }

    getSpaDockerTag(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('spaDockerTag') || 'formflow/spa:latest';
    }

    getApiDockerTag(): string {
        return vscode.workspace.getConfiguration(this.configSection).get<string>('apiDockerTag') || 'formflow/api:latest';
    }
}
