"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const dashboardProvider_1 = require("./providers/dashboardProvider");
const spaCommands_1 = require("./commands/spaCommands");
const apiCommands_1 = require("./commands/apiCommands");
const dockerComposeCommands_1 = require("./commands/dockerComposeCommands");
const terminalCommands_1 = require("./commands/terminalCommands");
const gitCommands_1 = require("./commands/gitCommands");
const dbCommands_1 = require("./commands/dbCommands");
const quickActionsCommands_1 = require("./commands/quickActionsCommands");
const npmCommands_1 = require("./commands/npmCommands");
const configurationService_1 = require("./services/configurationService");
const outputChannelService_1 = require("./services/outputChannelService");
async function activate(context) {
    const configService = new configurationService_1.ConfigurationService();
    const outputChannel = new outputChannelService_1.OutputChannelService('DevTools Hub');
    context.subscriptions.push(outputChannel.getChannel());
    // Initialize commands
    const spaCommands = new spaCommands_1.SpaCommands(outputChannel, configService);
    const apiCommands = new apiCommands_1.ApiCommands(outputChannel, configService);
    const dockerCommands = new dockerComposeCommands_1.DockerComposeCommands(outputChannel, configService);
    const terminalCommands = new terminalCommands_1.TerminalCommands(outputChannel);
    const gitCommands = new gitCommands_1.GitCommands(outputChannel);
    const dbCommands = new dbCommands_1.DbCommands(outputChannel);
    const quickActionsCommands = new quickActionsCommands_1.QuickActionsCommands(outputChannel, configService);
    const npmCommands = new npmCommands_1.NpmCommands(outputChannel, configService);
    // Register commands
    context.subscriptions.push(
    // SPA Commands
    vscode.commands.registerCommand('devtools.buildSpa', () => spaCommands.build()), vscode.commands.registerCommand('devtools.serveSpa', () => spaCommands.serve()), vscode.commands.registerCommand('devtools.buildSpaDocker', () => spaCommands.buildDocker()), vscode.commands.registerCommand('devtools.pushSpaDocker', () => spaCommands.pushDocker()), 
    // API Commands
    vscode.commands.registerCommand('devtools.buildApi', () => apiCommands.build()), vscode.commands.registerCommand('devtools.publishApi', () => apiCommands.publish()), vscode.commands.registerCommand('devtools.buildApiDocker', () => apiCommands.buildDocker()), vscode.commands.registerCommand('devtools.pushApiDocker', () => apiCommands.pushDocker()), 
    // Docker Compose Commands
    vscode.commands.registerCommand('devtools.dockerUp', () => dockerCommands.up()), vscode.commands.registerCommand('devtools.dockerDown', () => dockerCommands.down()), vscode.commands.registerCommand('devtools.dockerRestart', () => dockerCommands.restart()), vscode.commands.registerCommand('devtools.dockerLogs', () => dockerCommands.logs()), vscode.commands.registerCommand('devtools.dockerBuild', () => dockerCommands.build()), 
    // Terminal Commands
    vscode.commands.registerCommand('devtools.openTerminal', () => terminalCommands.openTerminalAtPath()), vscode.commands.registerCommand('devtools.openExplorer', () => terminalCommands.openInExplorer()), vscode.commands.registerCommand('devtools.openPackageJson', () => terminalCommands.openPackageJson()), vscode.commands.registerCommand('devtools.openCsproj', () => terminalCommands.openCsproj()), 
    // Git Commands
    vscode.commands.registerCommand('devtools.gitStatus', () => gitCommands.status()), vscode.commands.registerCommand('devtools.gitPull', () => gitCommands.pull()), vscode.commands.registerCommand('devtools.gitPush', () => gitCommands.push()), vscode.commands.registerCommand('devtools.gitFetch', () => gitCommands.fetch()), vscode.commands.registerCommand('devtools.gitAdd', () => gitCommands.addAll()), vscode.commands.registerCommand('devtools.gitCommit', () => gitCommands.commit()), vscode.commands.registerCommand('devtools.gitLog', () => gitCommands.viewLog()), vscode.commands.registerCommand('devtools.gitCreateBranch', () => gitCommands.createBranch()), 
    // Database Commands
    vscode.commands.registerCommand('devtools.dbMigrations', () => dbCommands.runMigrations()), vscode.commands.registerCommand('devtools.dbAddMigration', () => dbCommands.addMigration()), vscode.commands.registerCommand('devtools.dbUpdate', () => dbCommands.updateDatabase()), vscode.commands.registerCommand('devtools.dbSeed', () => dbCommands.seedDatabase()), vscode.commands.registerCommand('devtools.dbSchema', () => dbCommands.viewSchema()), vscode.commands.registerCommand('devtools.dbBackup', () => dbCommands.backupDatabase()), vscode.commands.registerCommand('devtools.dbRestore', () => dbCommands.restoreDatabase()), 
    // Quick Actions Commands
    vscode.commands.registerCommand('devtools.buildAll', () => quickActionsCommands.buildAll()), vscode.commands.registerCommand('devtools.startAll', () => quickActionsCommands.startAll()), vscode.commands.registerCommand('devtools.stopAll', () => quickActionsCommands.stopAll()), vscode.commands.registerCommand('devtools.restartAll', () => quickActionsCommands.restartAll()), vscode.commands.registerCommand('devtools.checkHealth', () => quickActionsCommands.checkHealth()), 
    // NPM Commands
    vscode.commands.registerCommand('devtools.npmInstall', () => npmCommands.installDependencies()), vscode.commands.registerCommand('devtools.npmUpdate', () => npmCommands.updatePackages()), vscode.commands.registerCommand('devtools.npmOutdated', () => npmCommands.checkOutdated()), vscode.commands.registerCommand('devtools.npmAudit', () => npmCommands.auditPackages()), vscode.commands.registerCommand('devtools.npmClean', () => npmCommands.cleanInstall()), vscode.commands.registerCommand('devtools.npmScripts', () => npmCommands.listScripts()));
    // Register dashboard
    const dashboardProvider = new dashboardProvider_1.DashboardProvider(context, configService, outputChannel);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider('devtools.dashboard', dashboardProvider));
    outputChannel.log('🚀 DevTools Hub activated!');
}
function deactivate() { }
//# sourceMappingURL=extension.js.map