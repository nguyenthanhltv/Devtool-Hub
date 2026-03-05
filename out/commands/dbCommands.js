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
exports.DbCommands = void 0;
const vscode = __importStar(require("vscode"));
class DbCommands {
    constructor(outputChannel) {
        this.outputChannel = outputChannel;
    }
    async runMigrations() {
        const terminal = vscode.window.createTerminal('DB Migrations');
        terminal.show();
        terminal.sendText('dotnet ef migrations run 2>&1');
        this.outputChannel.log('Running database migrations...');
    }
    async addMigration(name) {
        const terminal = vscode.window.createTerminal('DB Migration Add');
        terminal.show();
        if (name) {
            terminal.sendText(`dotnet ef migrations add ${name}`);
            this.outputChannel.log(`Migration added: ${name}`);
        }
        else {
            const migrationName = await vscode.window.showInputBox({
                prompt: 'Enter migration name',
                ignoreFocusOut: true
            });
            if (migrationName) {
                terminal.sendText(`dotnet ef migrations add ${migrationName}`);
            }
        }
    }
    async updateDatabase() {
        const terminal = vscode.window.createTerminal('DB Update');
        terminal.show();
        terminal.sendText('dotnet ef database update 2>&1');
        this.outputChannel.log('Updating database...');
    }
    async seedDatabase() {
        const terminal = vscode.window.createTerminal('DB Seed');
        terminal.show();
        terminal.sendText('dotnet run --seed 2>&1 || echo "No seed command found"');
        this.outputChannel.log('Seeding database...');
    }
    async viewSchema() {
        const terminal = vscode.window.createTerminal('DB Schema');
        terminal.show();
        terminal.sendText('dotnet ef dbcontext info 2>&1');
        this.outputChannel.log('Showing database schema...');
    }
    async runQuery() {
        const query = await vscode.window.showInputBox({
            prompt: 'Enter SQL query to execute',
            ignoreFocusOut: true
        });
        if (query) {
            const terminal = vscode.window.createTerminal('SQL Query');
            terminal.show();
            terminal.sendText(`echo "${query}" | sqlcmd -S localhost -d mydb 2>&1`);
            this.outputChannel.log(`Executing SQL: ${query}`);
        }
    }
    async connectToDb() {
        const connectionString = await vscode.window.showInputBox({
            prompt: 'Enter connection string',
            value: 'Server=localhost;Database=mydb;User Id=postgres;Password=;',
            ignoreFocusOut: true
        });
        if (connectionString) {
            this.outputChannel.log('Connection string updated');
        }
    }
    async backupDatabase() {
        const terminal = vscode.window.createTerminal('DB Backup');
        terminal.show();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        terminal.sendText(`pg_dump -U postgres -d mydb > backup_${timestamp}.sql 2>&1`);
        this.outputChannel.log('Creating database backup...');
    }
    async restoreDatabase() {
        const terminal = vscode.window.createTerminal('DB Restore');
        terminal.show();
        terminal.sendText('psql -U postgres -d mydb < backup.sql 2>&1');
        this.outputChannel.log('Restoring database...');
    }
}
exports.DbCommands = DbCommands;
//# sourceMappingURL=dbCommands.js.map