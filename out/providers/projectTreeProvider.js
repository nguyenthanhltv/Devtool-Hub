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
exports.ProjectTreeProvider = void 0;
const vscode = __importStar(require("vscode"));
class ProjectTreeProvider {
    constructor(configService) {
        this.configService = configService;
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }
    getTreeItem(element) {
        const treeItem = new vscode.TreeItem(element.label, element.collapsibleState ?? vscode.TreeItemCollapsibleState.None);
        treeItem.description = element.description;
        treeItem.iconPath = this.getIconForType(element);
        treeItem.command = element.command;
        if (element.type === 'status' && element.status) {
            treeItem.iconPath = this.getIconForStatus(element.status);
        }
        return treeItem;
    }
    getChildren(element) {
        if (!element) {
            return this.getRootNodes();
        }
        return this.getChildNodes(element);
    }
    getRootNodes() {
        return [
            {
                label: 'Angular (SPA)',
                type: 'angular',
                description: this.configService.getAngularPath(),
                collapsibleState: vscode.TreeItemCollapsibleState.Collapsed
            },
            {
                label: 'ASP.NET Core (API)',
                type: 'api',
                description: this.configService.getApiPath(),
                collapsibleState: vscode.TreeItemCollapsibleState.Collapsed
            },
            {
                label: 'Docker',
                type: 'docker',
                description: this.configService.getDockerPath(),
                collapsibleState: vscode.TreeItemCollapsibleState.Collapsed
            }
        ];
    }
    getChildNodes(element) {
        switch (element.type) {
            case 'angular':
                return [
                    {
                        label: 'Build',
                        type: 'angular',
                        description: 'Build Angular project',
                        command: {
                            command: 'formflow.buildAngular',
                            title: 'Build'
                        }
                    },
                    {
                        label: 'Serve',
                        type: 'angular',
                        description: 'Start dev server',
                        command: {
                            command: 'formflow.serveAngular',
                            title: 'Serve'
                        }
                    }
                ];
            case 'api':
                return [
                    {
                        label: 'Build',
                        type: 'api',
                        description: 'Build API project',
                        command: {
                            command: 'formflow.buildApi',
                            title: 'Build'
                        }
                    },
                    {
                        label: 'Publish',
                        type: 'api',
                        description: 'Publish API',
                        command: {
                            command: 'formflow.publishApi',
                            title: 'Publish'
                        }
                    }
                ];
            case 'docker':
                return [
                    {
                        label: 'Build Image',
                        type: 'docker',
                        description: 'Build Docker image',
                        command: {
                            command: 'formflow.dockerBuild',
                            title: 'Build'
                        }
                    },
                    {
                        label: 'Start Containers',
                        type: 'docker',
                        description: 'Start Docker containers',
                        command: {
                            command: 'formflow.dockerUp',
                            title: 'Up'
                        }
                    },
                    {
                        label: 'Stop Containers',
                        type: 'docker',
                        description: 'Stop Docker containers',
                        command: {
                            command: 'formflow.dockerDown',
                            title: 'Down'
                        }
                    }
                ];
            default:
                return [];
        }
    }
    getIconForType(_node) {
        return undefined;
    }
    getIconForStatus(_status) {
        return undefined;
    }
    refresh() {
        this._onDidChangeTreeData.fire(undefined);
    }
}
exports.ProjectTreeProvider = ProjectTreeProvider;
//# sourceMappingURL=projectTreeProvider.js.map