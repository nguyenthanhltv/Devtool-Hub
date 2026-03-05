import * as vscode from 'vscode';
import { DashboardProvider } from './providers/dashboardProvider';
import { SpaCommands } from './commands/spaCommands';
import { ApiCommands } from './commands/apiCommands';
import { DockerComposeCommands } from './commands/dockerComposeCommands';
import { TerminalCommands } from './commands/terminalCommands';
import { GitCommands } from './commands/gitCommands';
import { DbCommands } from './commands/dbCommands';
import { QuickActionsCommands } from './commands/quickActionsCommands';
import { NpmCommands } from './commands/npmCommands';
import { ConfigurationService } from './services/configurationService';
import { OutputChannelService } from './services/outputChannelService';

export async function activate(context: vscode.ExtensionContext): Promise<void> {
    const configService = new ConfigurationService();
    const outputChannel = new OutputChannelService('DevTools Hub');
    
    context.subscriptions.push(outputChannel.getChannel());

    // Initialize commands
    const spaCommands = new SpaCommands(outputChannel, configService);
    const apiCommands = new ApiCommands(outputChannel, configService);
    const dockerCommands = new DockerComposeCommands(outputChannel, configService);
    const terminalCommands = new TerminalCommands(outputChannel);
    const gitCommands = new GitCommands(outputChannel);
    const dbCommands = new DbCommands(outputChannel);
    const quickActionsCommands = new QuickActionsCommands(outputChannel, configService);
    const npmCommands = new NpmCommands(outputChannel, configService);

    // Register commands
    context.subscriptions.push(
        // SPA Commands
        vscode.commands.registerCommand('devtools.buildSpa', () => spaCommands.build()),
        vscode.commands.registerCommand('devtools.serveSpa', () => spaCommands.serve()),
        vscode.commands.registerCommand('devtools.buildSpaDocker', () => spaCommands.buildDocker()),
        vscode.commands.registerCommand('devtools.pushSpaDocker', () => spaCommands.pushDocker()),
        
        // API Commands
        vscode.commands.registerCommand('devtools.buildApi', () => apiCommands.build()),
        vscode.commands.registerCommand('devtools.publishApi', () => apiCommands.publish()),
        vscode.commands.registerCommand('devtools.buildApiDocker', () => apiCommands.buildDocker()),
        vscode.commands.registerCommand('devtools.pushApiDocker', () => apiCommands.pushDocker()),
        
        // Docker Compose Commands
        vscode.commands.registerCommand('devtools.dockerUp', () => dockerCommands.up()),
        vscode.commands.registerCommand('devtools.dockerDown', () => dockerCommands.down()),
        vscode.commands.registerCommand('devtools.dockerRestart', () => dockerCommands.restart()),
        vscode.commands.registerCommand('devtools.dockerLogs', () => dockerCommands.logs()),
        vscode.commands.registerCommand('devtools.dockerBuild', () => dockerCommands.build()),
        
        // Terminal Commands
        vscode.commands.registerCommand('devtools.openTerminal', () => terminalCommands.openTerminalAtPath()),
        vscode.commands.registerCommand('devtools.openExplorer', () => terminalCommands.openInExplorer()),
        vscode.commands.registerCommand('devtools.openPackageJson', () => terminalCommands.openPackageJson()),
        vscode.commands.registerCommand('devtools.openCsproj', () => terminalCommands.openCsproj()),
        
        // Git Commands
        vscode.commands.registerCommand('devtools.gitStatus', () => gitCommands.status()),
        vscode.commands.registerCommand('devtools.gitPull', () => gitCommands.pull()),
        vscode.commands.registerCommand('devtools.gitPush', () => gitCommands.push()),
        vscode.commands.registerCommand('devtools.gitFetch', () => gitCommands.fetch()),
        vscode.commands.registerCommand('devtools.gitAdd', () => gitCommands.addAll()),
        vscode.commands.registerCommand('devtools.gitCommit', () => gitCommands.commit()),
        vscode.commands.registerCommand('devtools.gitLog', () => gitCommands.viewLog()),
        vscode.commands.registerCommand('devtools.gitCreateBranch', () => gitCommands.createBranch()),
        
        // Database Commands
        vscode.commands.registerCommand('devtools.dbMigrations', () => dbCommands.runMigrations()),
        vscode.commands.registerCommand('devtools.dbAddMigration', () => dbCommands.addMigration()),
        vscode.commands.registerCommand('devtools.dbUpdate', () => dbCommands.updateDatabase()),
        vscode.commands.registerCommand('devtools.dbSeed', () => dbCommands.seedDatabase()),
        vscode.commands.registerCommand('devtools.dbSchema', () => dbCommands.viewSchema()),
        vscode.commands.registerCommand('devtools.dbBackup', () => dbCommands.backupDatabase()),
        vscode.commands.registerCommand('devtools.dbRestore', () => dbCommands.restoreDatabase()),
        
        // Quick Actions Commands
        vscode.commands.registerCommand('devtools.buildAll', () => quickActionsCommands.buildAll()),
        vscode.commands.registerCommand('devtools.startAll', () => quickActionsCommands.startAll()),
        vscode.commands.registerCommand('devtools.stopAll', () => quickActionsCommands.stopAll()),
        vscode.commands.registerCommand('devtools.restartAll', () => quickActionsCommands.restartAll()),
        vscode.commands.registerCommand('devtools.checkHealth', () => quickActionsCommands.checkHealth()),
        
        // NPM Commands
        vscode.commands.registerCommand('devtools.npmInstall', () => npmCommands.installDependencies()),
        vscode.commands.registerCommand('devtools.npmUpdate', () => npmCommands.updatePackages()),
        vscode.commands.registerCommand('devtools.npmOutdated', () => npmCommands.checkOutdated()),
        vscode.commands.registerCommand('devtools.npmAudit', () => npmCommands.auditPackages()),
        vscode.commands.registerCommand('devtools.npmClean', () => npmCommands.cleanInstall()),
        vscode.commands.registerCommand('devtools.npmScripts', () => npmCommands.listScripts())
    );

    // Register dashboard
    const dashboardProvider = new DashboardProvider(context, configService, outputChannel);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider('devtools.dashboard', dashboardProvider)
    );

    outputChannel.log('🚀 DevTools Hub activated!');
}

export function deactivate(): void {}
