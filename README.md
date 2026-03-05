# DevTools Hub

VS Code extension for building and deploying FormFlow projects (Angular & ASP.NET Core) with full DevOps support.

## Features

### Angular (SPA) Commands
- **Build**: Build Angular project with `ng build`
- **Serve**: Start Angular dev server with `ng serve`
- **Docker Build**: Build SPA Docker image
- **Docker Push**: Push SPA Docker image to registry

### ASP.NET Core (API) Commands
- **Build**: Build API with `dotnet build`
- **Publish**: Publish API with `dotnet publish`
- **Docker Build**: Build API Docker image
- **Docker Push**: Push API Docker image to registry

### Docker Compose Commands
- **Up**: Start containers with `docker compose up`
- **Down**: Stop containers with `docker compose down`
- **Restart**: Restart containers
- **Logs**: View container logs
- **Build**: Build containers with `docker compose build`

### Git Commands
- **Status**: View git status
- **Pull**: Pull from remote
- **Push**: Push to remote
- **Fetch**: Fetch from remote
- **Add All**: Stage all changes
- **Commit**: Commit changes
- **Log**: View commit history
- **Create Branch**: Create new branch

### Git Cheat Sheet
Quick reference for common Git commands organized by category:
- **Cơ bản**: init, clone, status, add, commit
- **Branch**: branch, checkout, create branch
- **Đồng bộ**: pull, push, fetch, merge
- **History**: log, diff, reset
- **Tiện ích**: stash, rebase, cherry-pick

### Database Commands
- **Run Migrations**: Run EF Core migrations
- **Add Migration**: Add new migration
- **Update Database**: Update database schema
- **Seed Database**: Seed data to database
- **View Schema**: View database schema
- **Backup DB**: Backup database
- **Restore DB**: Restore database

### NPM Commands
- **Install**: Install dependencies
- **Update**: Update packages
- **Outdated**: Check outdated packages
- **Audit**: Audit for vulnerabilities
- **Clean**: Clean install
- **Scripts**: List available scripts

### Quick Actions
- **Build All**: Build both SPA and API
- **Start All**: Start all services
- **Stop All**: Stop all services
- **Restart All**: Restart all services
- **Health Check**: Check service health

### Environment Files
- View and manage .env files
- Create new .env from template

### Request to Admin
- Send requests directly to admin via email
- Email: thanh.tn@eiu.edu.vn
- Easy-to-use form with subject and content fields

### Dashboard
- Webview dashboard with quick action buttons
- Project status indicators
- Easy access to all build/deploy commands
- 7 tabs: Quick, SPA, API, NPM, Env, Git, Request

## Installation

1. Open VS Code
2. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
3. Type `Extensions: Install from VSIX`
4. Select the `devtools-hub-2.4.0.vsix` file
5. Reload VS Code

## Configuration

Go to Settings (`Ctrl+,`) and search for "DevTools Hub":

| Setting | Default | Description |
|---------|---------|-------------|
| `devtools.spaPath` | `./FormFlow-SPA` | Path to Angular project |
| `devtools.apiPath` | `./FormFlow-API` | Path to ASP.NET Core API |
| `devtools.dockerPath` | `./FormFlow-API` | Path to Docker Compose directory |
| `devtools.nodePath` | `node` | Path to Node.js executable |
| `devtools.dotnetPath` | `dotnet` | Path to .NET CLI executable |
| `devtools.dockerPathExecutable` | `docker` | Path to Docker executable |
| `devtools.spaDockerTag` | `formflow/spa:latest` | SPA Docker image tag |
| `devtools.apiDockerTag` | `formflow/api:latest` | API Docker image tag |

## Usage

### Sidebar
1. Click on "DevTools Hub" in the activity bar
2. Use the dashboard or tree view to access commands
3. Switch between tabs: Quick, SPA, API, NPM, Env, Git, Request

### Git Cheat Sheet Tab
1. Click "Git" tab in the dashboard
2. Browse common Git commands organized by category
3. Quick reference for daily Git operations

### Request to Admin Tab
1. Click "Request" tab in the dashboard
2. Enter subject and content for your request
3. Click "Gửi yêu cầu" to open email client
4. Email will be sent to thanh.tn@eiu.edu.vn

### Commands Palette
Press `Ctrl+Shift+P` and search for:
- `DevTools: Build Angular`
- `DevTools: Serve Angular`
- `DevTools: Build API`
- `DevTools: Publish API`
- `DevTools: Docker Up`
- `DevTools: Docker Down`
- And many more...

## Requirements

- VS Code 1.85.0 or higher
- Node.js (for Angular)
- .NET SDK (for ASP.NET Core)
- Docker (for container operations)

## Development

### Setup
```bash
npm install
npm run compile
```

### Watch Mode
```bash
npm run watch
```

### Package Extension
```bash
npm run package
```

## License

MIT
