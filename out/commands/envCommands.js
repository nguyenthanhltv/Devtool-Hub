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
exports.EnvCommands = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
class EnvCommands {
    constructor(outputChannel, configService) {
        this.outputChannel = outputChannel;
        this.configService = configService;
        this.envFiles = new Map();
    }
    async getEnvFiles() {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            return [];
        }
        const basePath = workspaceFolder.uri.fsPath;
        const files = [];
        const envPatterns = [
            '.env',
            '.env.development',
            '.env.local',
            '.env.production',
            '.env.staging',
            '.env.test'
        ];
        for (const pattern of envPatterns) {
            const fullPath = path.join(basePath, pattern);
            if (fs.existsSync(fullPath)) {
                const variables = await this.parseEnvFile(fullPath);
                files.push({
                    name: pattern,
                    path: fullPath,
                    variables
                });
            }
        }
        const spaPath = path.join(basePath, this.configService.getSpaPath());
        const apiPath = path.join(basePath, this.configService.getApiPath());
        for (const folderPath of [spaPath, apiPath]) {
            if (fs.existsSync(folderPath)) {
                for (const pattern of envPatterns) {
                    const fullPath = path.join(folderPath, pattern);
                    if (fs.existsSync(fullPath)) {
                        const variables = await this.parseEnvFile(fullPath);
                        const exists = files.find(f => f.path === fullPath);
                        if (!exists) {
                            files.push({
                                name: `${path.basename(folderPath)}/${pattern}`,
                                path: fullPath,
                                variables
                            });
                        }
                    }
                }
            }
        }
        this.envFiles.clear();
        files.forEach(f => this.envFiles.set(f.path, f));
        return files;
    }
    async parseEnvFile(filePath) {
        if (!fs.existsSync(filePath)) {
            return [];
        }
        const content = fs.readFileSync(filePath, 'utf-8');
        const lines = content.split('\n');
        const variables = [];
        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) {
                if (trimmed.startsWith('#')) {
                    variables.push({
                        key: '',
                        value: '',
                        comment: trimmed
                    });
                }
                continue;
            }
            const eqIndex = trimmed.indexOf('=');
            if (eqIndex > -1) {
                const key = trimmed.substring(0, eqIndex).trim();
                let value = trimmed.substring(eqIndex + 1).trim();
                if ((value.startsWith('"') && value.endsWith('"')) ||
                    (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.substring(1, value.length - 1);
                }
                variables.push({ key, value });
            }
        }
        return variables;
    }
    async saveEnvFile(filePath, variables) {
        try {
            let content = '';
            for (const env of variables) {
                if (env.comment) {
                    content += `${env.comment}\n`;
                }
                else if (env.key) {
                    content += `${env.key}=${env.value}\n`;
                }
                else {
                    content += '\n';
                }
            }
            fs.writeFileSync(filePath, content, 'utf-8');
            this.outputChannel.log(`Saved: ${filePath}`);
            return true;
        }
        catch (error) {
            this.outputChannel.log(`Error saving file: ${error}`);
            return false;
        }
    }
    async createEnvFile(name, template) {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            this.outputChannel.log('No workspace folder open');
            return null;
        }
        const fullPath = path.join(workspaceFolder.uri.fsPath, name);
        let content = '';
        switch (template) {
            case 'node':
                content = `# Node.js Environment Variables
NODE_ENV=development
PORT=3000
API_URL=http://localhost:5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=formflow
DB_USER=postgres
DB_PASSWORD=
JWT_SECRET=your-jwt-secret-here
JWT_EXPIRES_IN=7d
`;
                break;
            case 'dotnet':
                content = `# .NET Environment Variables
ASPNETCORE_ENVIRONMENT=Development
ASPNETCORE_URLS=http://localhost:5000
ConnectionStrings__DefaultConnection=Host=localhost;Database=formflow;Username=postgres;Password=
JWT__Secret=your-jwt-secret-here
JWT__Issuer=formflow-api
JWT__Audience=formflow-app
`;
                break;
            default:
                content = `# Environment Variables
# Add your variables here
`;
        }
        try {
            fs.writeFileSync(fullPath, content, 'utf-8');
            this.outputChannel.log(`Created: ${fullPath}`);
            return fullPath;
        }
        catch (error) {
            this.outputChannel.log(`Error creating file: ${error}`);
            return null;
        }
    }
    async addVariable(filePath, key, value) {
        const variables = await this.parseEnvFile(filePath);
        const existing = variables.find(v => v.key === key);
        if (existing) {
            existing.value = value;
        }
        else {
            variables.push({ key, value });
        }
        return await this.saveEnvFile(filePath, variables);
    }
    async updateVariable(filePath, key, newValue) {
        const variables = await this.parseEnvFile(filePath);
        const variable = variables.find(v => v.key === key);
        if (variable) {
            variable.value = newValue;
            return await this.saveEnvFile(filePath, variables);
        }
        return false;
    }
    async deleteVariable(filePath, key) {
        const variables = await this.parseEnvFile(filePath);
        const index = variables.findIndex(v => v.key === key);
        if (index > -1) {
            variables.splice(index, 1);
            return await this.saveEnvFile(filePath, variables);
        }
        return false;
    }
    async copyValue(key) {
        const files = await this.getEnvFiles();
        for (const file of files) {
            const variable = file.variables.find(v => v.key === key);
            if (variable) {
                await vscode.env.clipboard.writeText(variable.value);
                this.outputChannel.log(`Copied: ${key}=${variable.value}`);
                vscode.window.showInformationMessage(`Copied ${key} to clipboard`);
                return;
            }
        }
        this.outputChannel.log(`Variable not found: ${key}`);
        vscode.window.showErrorMessage(`Variable not found: ${key}`);
    }
    async openInEditor(filePath) {
        const uri = vscode.Uri.file(filePath);
        await vscode.window.showTextDocument(uri);
    }
    async createFromTemplate() {
        const templates = [
            { label: 'Empty .env', detail: 'Create empty .env file', template: 'empty' },
            { label: 'Node.js .env', detail: 'Template for Node.js project', template: 'node' },
            { label: '.NET .env', detail: 'Template for .NET project', template: 'dotnet' }
        ];
        const selected = await vscode.window.showQuickPick(templates, {
            placeHolder: 'Select a template'
        });
        if (!selected)
            return;
        const fileName = await vscode.window.showInputBox({
            prompt: 'Enter file name',
            value: '.env',
            validateInput: (value) => {
                if (!value)
                    return 'File name is required';
                if (!value.startsWith('.env'))
                    return 'File should start with .env';
                return null;
            }
        });
        if (!fileName)
            return;
        const filePath = await this.createEnvFile(fileName, selected.template);
        if (filePath) {
            await this.openInEditor(filePath);
        }
    }
}
exports.EnvCommands = EnvCommands;
//# sourceMappingURL=envCommands.js.map