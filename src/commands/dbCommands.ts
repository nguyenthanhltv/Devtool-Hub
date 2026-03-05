import * as vscode from 'vscode';
import { OutputChannelService } from '../services/outputChannelService';

export class DbCommands {
    private outputChannel: OutputChannelService;

    constructor(outputChannel: OutputChannelService) {
        this.outputChannel = outputChannel;
    }

    async runMigrations(): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Migrations');
        terminal.show();
        terminal.sendText('dotnet ef migrations run 2>&1');
        this.outputChannel.log('Running database migrations...');
    }

    async addMigration(name?: string): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Migration Add');
        terminal.show();
        
        if (name) {
            terminal.sendText(`dotnet ef migrations add ${name}`);
            this.outputChannel.log(`Migration added: ${name}`);
        } else {
            const migrationName = await vscode.window.showInputBox({
                prompt: 'Enter migration name',
                ignoreFocusOut: true
            });
            if (migrationName) {
                terminal.sendText(`dotnet ef migrations add ${migrationName}`);
            }
        }
    }

    async updateDatabase(): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Update');
        terminal.show();
        terminal.sendText('dotnet ef database update 2>&1');
        this.outputChannel.log('Updating database...');
    }

    async seedDatabase(): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Seed');
        terminal.show();
        terminal.sendText('dotnet run --seed 2>&1 || echo "No seed command found"');
        this.outputChannel.log('Seeding database...');
    }

    async viewSchema(): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Schema');
        terminal.show();
        terminal.sendText('dotnet ef dbcontext info 2>&1');
        this.outputChannel.log('Showing database schema...');
    }

    async runQuery(): Promise<void> {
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

    async connectToDb(): Promise<void> {
        const connectionString = await vscode.window.showInputBox({
            prompt: 'Enter connection string',
            value: 'Server=localhost;Database=mydb;User Id=postgres;Password=;',
            ignoreFocusOut: true
        });
        
        if (connectionString) {
            this.outputChannel.log('Connection string updated');
        }
    }

    async backupDatabase(): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Backup');
        terminal.show();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        terminal.sendText(`pg_dump -U postgres -d mydb > backup_${timestamp}.sql 2>&1`);
        this.outputChannel.log('Creating database backup...');
    }

    async restoreDatabase(): Promise<void> {
        const terminal = vscode.window.createTerminal('DB Restore');
        terminal.show();
        terminal.sendText('psql -U postgres -d mydb < backup.sql 2>&1');
        this.outputChannel.log('Restoring database...');
    }
}
