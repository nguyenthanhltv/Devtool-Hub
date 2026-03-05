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
exports.DashboardProvider = void 0;
const vscode = __importStar(require("vscode"));
const envCommands_1 = require("../commands/envCommands");
class DashboardProvider {
    constructor(context, configService, outputChannel) {
        this.context = context;
        this.configService = configService;
        this.outputChannel = outputChannel;
        this.activeTab = 'quick';
        this.envFiles = [];
        this.envCommands = new envCommands_1.EnvCommands(outputChannel, configService);
    }
    async loadEnvFiles() {
        this.envFiles = await this.envCommands.getEnvFiles();
    }
    resolveWebviewView(webviewView, _context, _token) {
        this.view = webviewView;
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this.context.extensionUri]
        };
        this.loadEnvFiles().then(() => {
            webviewView.webview.html = this.getHtmlContent();
        });
        webviewView.webview.onDidReceiveMessage(this.handleMessage.bind(this));
    }
    refresh() {
        if (this.view) {
            this.loadEnvFiles().then(() => {
                this.view.webview.html = this.getHtmlContent();
            });
        }
    }
    async handleMessage(message) {
        if (message.tab) {
            this.activeTab = message.tab;
            if (message.tab === 'env') {
                await this.loadEnvFiles();
            }
            this.refresh();
            return;
        }
        switch (message.command) {
            case 'buildSpa':
                vscode.commands.executeCommand('devtools.buildSpa');
                break;
            case 'serveSpa':
                vscode.commands.executeCommand('devtools.serveSpa');
                break;
            case 'buildSpaDocker':
                vscode.commands.executeCommand('devtools.buildSpaDocker');
                break;
            case 'pushSpaDocker':
                vscode.commands.executeCommand('devtools.pushSpaDocker');
                break;
            case 'buildApi':
                vscode.commands.executeCommand('devtools.buildApi');
                break;
            case 'publishApi':
                vscode.commands.executeCommand('devtools.publishApi');
                break;
            case 'buildApiDocker':
                vscode.commands.executeCommand('devtools.buildApiDocker');
                break;
            case 'pushApiDocker':
                vscode.commands.executeCommand('devtools.pushApiDocker');
                break;
            case 'buildAll':
                vscode.commands.executeCommand('devtools.buildAll');
                break;
            case 'startAll':
                vscode.commands.executeCommand('devtools.startAll');
                break;
            case 'stopAll':
                vscode.commands.executeCommand('devtools.stopAll');
                break;
            case 'restartAll':
                vscode.commands.executeCommand('devtools.restartAll');
                break;
            case 'checkHealth':
                vscode.commands.executeCommand('devtools.checkHealth');
                break;
            case 'npmInstall':
                vscode.commands.executeCommand('devtools.npmInstall');
                break;
            case 'npmUpdate':
                vscode.commands.executeCommand('devtools.npmUpdate');
                break;
            case 'npmOutdated':
                vscode.commands.executeCommand('devtools.npmOutdated');
                break;
            case 'npmAudit':
                vscode.commands.executeCommand('devtools.npmAudit');
                break;
            case 'npmClean':
                vscode.commands.executeCommand('devtools.npmClean');
                break;
            case 'npmScripts':
                vscode.commands.executeCommand('devtools.npmScripts');
                break;
            case 'envSelect':
                this.envCommands.openInEditor(message.path);
                break;
            case 'envCreate':
                this.envCommands.createFromTemplate();
                break;
            case 'showOutput':
                this.outputChannel.show();
                break;
            case 'copyToTerminal':
                const terminal = vscode.window.activeTerminal || vscode.window.createTerminal();
                terminal.show();
                terminal.sendText(message.text, false);
                break;
        }
    }
    getEnvFilesHtml() {
        if (this.envFiles.length === 0) {
            return `<div style="text-align: center; color: #888; padding: 20px;">📁 No .env files found</div>`;
        }
        let html = '<div class="env-list">';
        for (const file of this.envFiles) {
            const varCount = file.variables.filter(v => v.key).length;
            html += `
                <div class="env-file">
                    <div class="env-file-title" onclick="sendMessage('envSelect', {path: '${file.path}'})">
                        📄 ${file.name} <span class="env-count">${varCount} vars</span>
                    </div>
                    <div class="env-vars">
            `;
            const displayVars = file.variables.filter(v => v.key).slice(0, 5);
            for (const env of displayVars) {
                const displayValue = env.value.length > 25 ? env.value.substring(0, 25) + '...' : env.value;
                html += `<div class="env-var"><span class="env-key">${env.key}</span><span class="env-value">${displayValue}</span></div>`;
            }
            if (varCount > 5) {
                html += `<div class="env-more">+${varCount - 5} more...</div>`;
            }
            html += `</div></div>`;
        }
        return html + '</div>';
    }
    getGitCheatSheet() {
        const gitData = {
            "🔰 Cơ bản": {
                "git init": { desc: "Khởi tạo Git repository", options: [
                        { cmd: "git init", desc: "Tạo repo mới trong thư mục hiện tại" },
                        { cmd: "git init -b main", desc: "Tạo repo với branch chính là main" },
                        { cmd: "git init --bare", desc: "Tạo repo trống (dùng làm remote server)" },
                        { cmd: "git init -D", desc: "Tạo repo với tên .git tùy chỉnh" }
                    ] },
                "git clone": { desc: "Sao chép repository từ remote", options: [
                        { cmd: "git clone <url>", desc: "Clone toàn bộ repo" },
                        { cmd: "git clone <url> <folder>", desc: "Clone vào thư mục cụ thể" },
                        { cmd: "git clone --depth 1 <url>", desc: "Clone chỉ 1 commit gần nhất" },
                        { cmd: "git clone --branch <branch> <url>", desc: "Clone một branch cụ thể" }
                    ] },
                "git status": { desc: "Xem trạng thái working directory", options: [
                        { cmd: "git status", desc: "Xem trạng thái chi tiết" },
                        { cmd: "git status -s", desc: "Xem trạng thái ngắn gọn" },
                        { cmd: "git status --porcelain", desc: "Xem trạng thái dạng machine-readable" },
                        { cmd: "git status -sb", desc: "Xem trạng thái với branch" }
                    ] },
                "git add": { desc: "Thêm file vào staging area", options: [
                        { cmd: "git add .", desc: "Thêm tất cả file thay đổi" },
                        { cmd: "git add -A", desc: "Thêm cả file xóa" },
                        { cmd: "git add <file>", desc: "Thêm file cụ thể" },
                        { cmd: "git add -p", desc: "Thêm từng phần thay đổi" },
                        { cmd: "git add -u", desc: "Chỉ thêm file đã tracked" }
                    ] },
                "git rm": { desc: "Xóa file khỏi Git", options: [
                        { cmd: "git rm <file>", desc: "Xóa file và staged" },
                        { cmd: "git rm --cached <file>", desc: "Xóa khỏi staged, giữ file" },
                        { cmd: "git rm -r <folder>", desc: "Xóa folder recursiv" }
                    ] },
                "git mv": { desc: "Di chuyển/đổi tên file", options: [
                        { cmd: "git mv <old> <new>", desc: "Đổi tên file" },
                        { cmd: "git mv <file> <folder>/", desc: "Di chuyển file" }
                    ] },
                "git commit": { desc: "Lưu thay đổi vào lịch sử", options: [
                        { cmd: 'git commit -m "msg"', desc: "Commit với message" },
                        { cmd: "git commit -am \"msg\"", desc: "Add + commit cùng lúc" },
                        { cmd: "git commit --amend", desc: "Sửa commit cuối" },
                        { cmd: "git commit --amend --no-edit", desc: "Sửa commit không đổi message" },
                        { cmd: "git commit -v", desc: "Commit hiển thị diff" }
                    ] }
            },
            "🌿 Branch": {
                "git branch": { desc: "Quản lý nhánh", options: [
                        { cmd: "git branch", desc: "Liệt kê các branch local" },
                        { cmd: "git branch -a", desc: "Liệt kê tất cả branch" },
                        { cmd: "git branch -r", desc: "Liệt kê branch remote" },
                        { cmd: "git branch <name>", desc: "Tạo branch mới" },
                        { cmd: "git branch -d <name>", desc: "Xóa branch đã merge" },
                        { cmd: "git branch -D <name>", desc: "Xóa branch force" },
                        { cmd: "git branch -m <old> <new>", desc: "Đổi tên branch" }
                    ] },
                "git checkout": { desc: "Chuyển đổi branch", options: [
                        { cmd: "git checkout <branch>", desc: "Chuyển sang branch" },
                        { cmd: "git checkout -b <name>", desc: "Tạo và chuyển branch mới" },
                        { cmd: "git checkout -b <name> <upstream>", desc: "Tạo branch từ remote" },
                        { cmd: "git checkout -", desc: "Chuyển về branch trước" }
                    ] },
                "git switch": { desc: "Chuyển branch (Git mới)", options: [
                        { cmd: "git switch <branch>", desc: "Chuyển sang branch" },
                        { cmd: "git switch -c <name>", desc: "Tạo và chuyển branch mới" },
                        { cmd: "git switch --detach <commit>", desc: "Chuyển về commit cụ thể" },
                        { cmd: "git switch -", desc: "Chuyển về branch trước" }
                    ] },
                "git restore": { desc: "Khôi phục file", options: [
                        { cmd: "git restore <file>", desc: "Khôi phục file chưa staged" },
                        { cmd: "git restore --staged <file>", desc: "Bỏ staged file" },
                        { cmd: "git restore --staged .", desc: "Bỏ staged tất cả" },
                        { cmd: "git restore --source=HEAD <file>", desc: "Khôi phục từ commit cuối" },
                        { cmd: "git restore -p <file>", desc: "Khôi phục từng phần" }
                    ] }
            },
            "⬆️⬇️ Đồng bộ": {
                "git pull": { desc: "Tải và merge từ remote", options: [
                        { cmd: "git pull", desc: "Pull từ default remote" },
                        { cmd: "git pull --rebase", desc: "Pull dùng rebase thay merge" },
                        { cmd: "git pull origin <branch>", desc: "Pull từ branch cụ thể" },
                        { cmd: "git pull --all", desc: "Pull tất cả branches" }
                    ] },
                "git push": { desc: "Đẩy lên remote", options: [
                        { cmd: "git push", desc: "Push lên default remote" },
                        { cmd: "git push -u origin <branch>", desc: "Push và set upstream" },
                        { cmd: "git push -f", desc: "Force push (cẩn thận!)" },
                        { cmd: "git push origin --delete <branch>", desc: "Xóa branch trên remote" },
                        { cmd: "git push --tags", desc: "Push tất cả tags" }
                    ] },
                "git fetch": { desc: "Tải dữ liệu từ remote", options: [
                        { cmd: "git fetch", desc: "Fetch từ default remote" },
                        { cmd: "git fetch --all", desc: "Fetch tất cả remotes" },
                        { cmd: "git fetch origin", desc: "Fetch từ origin" },
                        { cmd: "git fetch --prune", desc: "Fetch và xóa refs cũ" }
                    ] },
                "git merge": { desc: "Gộp branch", options: [
                        { cmd: "git merge <branch>", desc: "Merge branch vào hiện tại" },
                        { cmd: "git merge --no-ff <branch>", desc: "Merge giữ lại lịch sử branch" },
                        { cmd: "git merge --abort", desc: "Hủy merge đang xung đột" },
                        { cmd: "git merge --squash <branch>", desc: "Merge gộp thành 1 commit" }
                    ] }
            },
            "📜 Lịch sử": {
                "git log": { desc: "Xem lịch sử commit", options: [
                        { cmd: "git log", desc: "Xem lịch sử chi tiết" },
                        { cmd: "git log --oneline", desc: "Xem lịch sử ngắn gọn" },
                        { cmd: "git log --oneline -10", desc: "Xem 10 commit gần nhất" },
                        { cmd: "git log --graph --oneline", desc: "Xem lịch sử dạng cây" },
                        { cmd: "git log --author=<name>", desc: "Xem commit của user" },
                        { cmd: "git log --since=\"2024-01-01\"", desc: "Xem commit từ ngày" },
                        { cmd: "git log -p <file>", desc: "Xem lịch sử file" }
                    ] },
                "git diff": { desc: "Xem sự khác biệt", options: [
                        { cmd: "git diff", desc: "Diff chưa staged" },
                        { cmd: "git diff --staged", desc: "Diff đã staged" },
                        { cmd: "git diff HEAD~1", desc: "Diff so với 1 commit trước" },
                        { cmd: "git diff <file>", desc: "Diff một file cụ thể" },
                        { cmd: "git diff branch1..branch2", desc: "Diff giữa 2 branches" }
                    ] },
                "git reset": { desc: "Hoàn tác thay đổi", options: [
                        { cmd: "git reset --soft HEAD~1", desc: "Undo commit, giữ thay đổi" },
                        { cmd: "git reset --hard HEAD~1", desc: "Undo commit, xóa thay đổi" },
                        { cmd: "git reset <file>", desc: "Unstage một file" },
                        { cmd: "git reset --mixed HEAD~1", desc: "Undo, bỏ staged" }
                    ] },
                "git reflog": { desc: "Xem lịch sử thay đổi", options: [
                        { cmd: "git reflog", desc: "Xem toàn bộ reflog" },
                        { cmd: "git reflog show HEAD", desc: "Xem reflog của HEAD" },
                        { cmd: "git reflog expire", desc: "Dọn dẹp reflog" }
                    ] },
                "git show": { desc: "Xem chi tiết commit", options: [
                        { cmd: "git show <commit>", desc: "Xem chi tiết commit" },
                        { cmd: "git show --stat", desc: "Xem thống kê commit" },
                        { cmd: "git show :<file>", desc: "Xem file trong staged" }
                    ] },
                "git cherry-pick": { desc: "Chọn commit cụ thể", options: [
                        { cmd: "git cherry-pick <commit>", desc: "Áp dụng commit" },
                        { cmd: "git cherry-pick -n <commit>", desc: "Áp dụng không commit" },
                        { cmd: "git cherry-pick --abort", desc: "Hủy cherry-pick" }
                    ] },
                "git revert": { desc: "Hoàn tác commit", options: [
                        { cmd: "git revert <commit>", desc: "Tạo commit hoàn tác" },
                        { cmd: "git revert -n <commit>", desc: "Hoàn tác không commit" }
                    ] }
            },
            "📦 Stash": {
                "git stash": { desc: "Lưu tạm thay đổi", options: [
                        { cmd: "git stash", desc: "Lưu tạm thay đổi" },
                        { cmd: 'git stash save "msg"', desc: "Lưu với message" },
                        { cmd: "git stash list", desc: "Xem danh sách stash" },
                        { cmd: "git stash pop", desc: "Áp dụng và xóa stash" },
                        { cmd: "git stash apply", desc: "Áp dụng stash (giữ lại)" },
                        { cmd: "git stash drop", desc: "Xóa stash" },
                        { cmd: "git stash clear", desc: "Xóa tất cả stash" },
                        { cmd: "git stash show", desc: "Xem chi tiết stash" },
                        { cmd: "git stash branch <name>", desc: "Tạo branch từ stash" }
                    ] }
            },
            "🔀 Remote": {
                "git remote": { desc: "Quản lý remote", options: [
                        { cmd: "git remote -v", desc: "Xem remotes chi tiết" },
                        { cmd: "git remote add origin <url>", desc: "Thêm remote mới" },
                        { cmd: "git remote remove origin", desc: "Xóa remote" },
                        { cmd: "git remote set-url origin <url>", desc: "Đổi URL remote" },
                        { cmd: "git remote -vv", desc: "Xem remote và branches" }
                    ] },
                "git pull/push": { desc: "Đồng bộ với remote", options: [
                        { cmd: "git pull origin <branch>", desc: "Pull từ branch" },
                        { cmd: "git push origin <branch>", desc: "Push lên branch" },
                        { cmd: "git push -u origin <branch>", desc: "Push và set upstream" }
                    ] }
            },
            "🔧 Tiện ích": {
                "git rebase": { desc: "Sắp xếp lại commit", options: [
                        { cmd: "git rebase <branch>", desc: "Rebase onto branch" },
                        { cmd: "git rebase -i HEAD~3", desc: "Interactive rebase 3 commit" },
                        { cmd: "git rebase --continue", desc: "Tiếp tục sau khi resolve" },
                        { cmd: "git rebase --abort", desc: "Hủy rebase" },
                        { cmd: "git rebase --skip", desc: "Bỏ qua commit hiện tại" }
                    ] },
                "git tag": { desc: "Quản lý tag", options: [
                        { cmd: "git tag", desc: "Liệt kê tags" },
                        { cmd: 'git tag -a v1.0 -m "msg"', desc: "Tạo annotated tag" },
                        { cmd: "git tag <tag>", desc: "Tạo lightweight tag" },
                        { cmd: "git tag -d <tag>", desc: "Xóa tag local" },
                        { cmd: "git push origin --tags", desc: "Push tất cả tags" },
                        { cmd: "git push origin :refs/tags/<tag>", desc: "Xóa tag trên remote" }
                    ] },
                "git clean": { desc: "Xóa file chưa theo dõi", options: [
                        { cmd: "git clean -fd", desc: "Xóa file và folder" },
                        { cmd: "git clean -fdx", desc: "Xóa cả file ignored" },
                        { cmd: "git clean -n", desc: "Xem trước các file sẽ xóa" }
                    ] },
                "git config": { desc: "Cấu hình Git", options: [
                        { cmd: "git config --list", desc: "Xem cấu hình" },
                        { cmd: 'git config --global user.name "name"', desc: "Đặt tên user" },
                        { cmd: 'git config --global user.email "email"', desc: "Đặt email user" },
                        { cmd: "git config --global --edit", desc: "Sửa file config" }
                    ] },
                "git bisect": { desc: "Tìm bug", options: [
                        { cmd: "git bisect start", desc: "Bắt đầu tìm kiếm" },
                        { cmd: "git bisect bad", desc: "Đánh dấu commit hiện tại có bug" },
                        { cmd: "git bisect good <commit>", desc: "Đánh dấu commit tốt" },
                        { cmd: "git bisect reset", desc: "Kết thúc bisect" }
                    ] },
                "git blame": { desc: "Xem ai đã sửa", options: [
                        { cmd: "git blame <file>", desc: "Xem ai sửa từng dòng" },
                        { cmd: "git blame -L 1,10 <file>", desc: "Xem dòng 1-10" },
                        { cmd: "git blame -w", desc: "Bỏ qua whitespace" }
                    ] },
                "git worktree": { desc: "Làm việc nhiều branch", options: [
                        { cmd: "git worktree list", desc: "Liệt kê worktrees" },
                        { cmd: "git worktree add <path> <branch>", desc: "Tạo worktree mới" },
                        { cmd: "git worktree remove <path>", desc: "Xóa worktree" }
                    ] },
                "git submodule": { desc: "Quản lý submodule", options: [
                        { cmd: "git submodule add <url> <path>", desc: "Thêm submodule" },
                        { cmd: "git submodule update --init", desc: "Cập nhật submodule" },
                        { cmd: "git submodule status", desc: "Xem trạng thái submodule" }
                    ] },
                "git archive": { desc: "Tạo file nén", options: [
                        { cmd: "git archive -o latest.zip HEAD", desc: "Tạo zip không có .git" },
                        { cmd: "git archive --format=tar HEAD | gzip > latest.tar.gz", desc: "Tạo tar.gz" }
                    ] },
                "git grep": { desc: "Tìm kiếm trong code", options: [
                        { cmd: "git grep \"keyword\"", desc: "Tìm từ khóa trong code" },
                        { cmd: "git grep -n \"keyword\"", desc: "Tìm với số dòng" },
                        { cmd: "git grep -c \"keyword\"", desc: "Đếm số lần xuất hiện" },
                        { cmd: "git grep --before=3 \"keyword\"", desc: "Tìm với 3 dòng trước" }
                    ] }
            },
            "👥 Workflow Team": {
                "workflow": { desc: "Quy trình làm việc theo team", options: [
                        { cmd: "git checkout -b feature/abc", desc: "Tạo feature branch mới" },
                        { cmd: "git add .", desc: "Add tất cả thay đổi" },
                        { cmd: "git commit -m \"feat: add abc\"", desc: "Commit với Conventional Commits" },
                        { cmd: "git push origin feature/abc", desc: "Push lên remote" },
                        { cmd: "git fetch origin", desc: "Cập nhật danh sách branch" },
                        { cmd: "git pull origin main", desc: "Pull code mới nhất từ main" },
                        { cmd: "git rebase main", desc: "Rebase lên main trước khi tạo PR" }
                    ] }
            }
        };
        let html = `<div class="git-section">
            <div class="git-title">📚 Git Cheat Sheet</div>
            <div class="git-tip">👆 Bấm danh mục → Bấm lệnh → Xem mô tả</div>`;
        let catIndex = 0;
        for (const [category, commands] of Object.entries(gitData)) {
            const isFirst = catIndex === 0;
            html += `
                <div class="git-category" onclick="toggleGitCategory(this)">
                    <span>${category}</span><span class="toggle-icon">${isFirst ? '▲' : '▼'}</span>
                </div>
                <div class="git-commands" style="display: ${isFirst ? 'block' : 'none'}">`;
            for (const [cmd, data] of Object.entries(commands)) {
                const options = data.options || [];
                const desc = data.desc || '';
                html += `
                    <div class="git-cmd" onclick="toggleGitCommand(this)">
                        <code>${cmd}</code><span class="git-cmd-desc">${options.length} options</span><span class="toggle-icon2">▼</span>
                        <div class="git-cmd-info">${desc}</div>
                        <div class="git-options" style="display: none;">`;
                for (const opt of options) {
                    html += `<div class="git-opt"><div class="git-opt-content"><code>${opt.cmd}</code><span class="git-opt-desc">${opt.desc}</span></div><span class="git-actions"><button class="git-btn-copy" data-cmd="${opt.cmd.replace(/"/g, '"')}">📋</button><button class="git-btn-run" data-cmd="${opt.cmd.replace(/"/g, '"')}">⚡</button></span></div>`;
                }
                html += `</div></div>`;
            }
            html += `</div>`;
            catIndex++;
        }
        html += `</div>
            <script>
                document.addEventListener('DOMContentLoaded', function() {
                    window.toggleGitCategory = function(el) {
                        const commands = el.nextElementSibling;
                        const icon = el.querySelector('.toggle-icon');
                        if (commands.style.display === 'none' || commands.style.display === '') {
                            document.querySelectorAll('.git-commands').forEach(c => c.style.display = 'none');
                            document.querySelectorAll('.toggle-icon').forEach(i => i.textContent = '▼');
                            commands.style.display = 'block';
                            icon.textContent = '▲';
                        } else {
                            commands.style.display = 'none';
                            icon.textContent = '▼';
                        }
                    };
                    
                    window.toggleGitCommand = function(el) {
                        const options = el.querySelector('.git-options');
                        const icon2 = el.querySelector('.toggle-icon2');
                        if (options.style.display === 'none' || options.style.display === '') {
                            document.querySelectorAll('.git-options').forEach(o => o.style.display = 'none');
                            document.querySelectorAll('.toggle-icon2').forEach(i => i.textContent = '▼');
                            options.style.display = 'block';
                            icon2.textContent = '▲';
                        } else {
                            options.style.display = 'none';
                            icon2.textContent = '▼';
                        }
                    };
                    
                    document.querySelectorAll('.git-btn-copy').forEach(function(btn) {
                        btn.onclick = function(e) {
                            e.stopPropagation();
                            var cmd = this.getAttribute('data-cmd').replace(/"/g, '"');
                            navigator.clipboard.writeText(cmd).then(function() {
                                var original = btn.textContent;
                                btn.textContent = '✅';
                                setTimeout(function() { btn.textContent = original; }, 1000);
                            });
                        };
                    });
                    
                    document.querySelectorAll('.git-btn-run').forEach(function(btn) {
                        btn.onclick = function(e) {
                            e.stopPropagation();
                            var cmd = this.getAttribute('data-cmd').replace(/"/g, '"');
                            sendMessage('copyToTerminal', {text: cmd});
                        };
                    });
                });
            </script>`;
        return html;
    }
    getSupportSection() {
        return `
            <div class="support-section">
                <div class="support-title">💙 Support</div>
                <div class="support-content">
                    <p>Nếu bạn cần hỗ trợ hoặc có câu hỏi, vui lòng liên hệ:</p>
                    <div class="support-item">
                        <span class="support-label">📧 Email:</span>
                        <span class="support-value">thanh.tn@eiu.edu.vn</span>
                    </div>
                    <div class="support-item">
                        <span class="support-label">🔗 GitHub:</span>
                        <span class="support-value">github.com/nguyenthanhltv/Devtool-Hub</span>
                    </div>
                </div>
                <div class="support-footer">
                    <small>Cảm ơn bạn đã sử dụng DevTools Hub! 🚀</small>
                </div>
            </div>`;
    }
    getHtmlContent() {
        const spaPath = this.configService.getSpaPath();
        const apiPath = this.configService.getApiPath();
        const spaDockerTag = this.configService.getSpaDockerTag();
        const apiDockerTag = this.configService.getApiDockerTag();
        const spaActive = this.activeTab === 'spa' ? 'active' : '';
        const apiActive = this.activeTab === 'api' ? 'active' : '';
        const quickActive = this.activeTab === 'quick' ? 'active' : '';
        const npmActive = this.activeTab === 'npm' ? 'active' : '';
        const envActive = this.activeTab === 'env' ? 'active' : '';
        const gitActive = this.activeTab === 'git' ? 'active' : '';
        const envFilesHtml = this.getEnvFilesHtml();
        const gitCheatSheet = this.getGitCheatSheet();
        const supportSection = this.getSupportSection();
        return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 12px; background: #1e1e1e; color: #d4d4d4; }
        .header { text-align: center; padding: 10px 0; border-bottom: 1px solid #3d3d3d; margin-bottom: 12px; }
        .header h1 { font-size: 15px; color: #fff; }
        .tabs { display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; margin-bottom: 12px; }
        .tab { padding: 8px 4px; border: none; border-radius: 6px; cursor: pointer; font-size: 9px; font-weight: 600; transition: all 0.2s; background: #2d2d2d; color: #888; text-align: center; }
        .tab.active { background: #3B82F6; color: #fff; }
        .tab:hover:not(.active) { background: #3d3d3d; }
        .section { margin-bottom: 12px; }
        .section-title { font-size: 10px; font-weight: 600; color: #888; text-transform: uppercase; margin-bottom: 8px; }
        .path-info { background: #2d2d2d; padding: 6px 8px; border-radius: 6px; margin-bottom: 8px; font-size: 9px; color: #888; font-family: monospace; word-break: break-all; }
        .btn-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
        .btn { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px 8px; border: none; border-radius: 6px; cursor: pointer; font-size: 10px; font-weight: 500; transition: all 0.2s; gap: 3px; }
        .btn:hover { transform: translateY(-2px); }
        .btn-build { background: linear-gradient(135deg, #3B82F6, #2563eb); color: white; }
        .btn-start { background: linear-gradient(135deg, #22c55e, #16a34a); color: white; }
        .btn-stop { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; }
        .btn-restart { background: linear-gradient(135deg, #f59e0b, #d97706); color: white; }
        .btn-health { background: linear-gradient(135deg, #10b981, #059669); color: white; }
        .btn-docker { background: linear-gradient(135deg, #2496ed, #0dcaf0); color: white; }
        .btn-push { background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; }
        .btn-serve { background: linear-gradient(135deg, #22c55e, #16a34a); color: white; }
        .btn-publish { background: linear-gradient(135deg, #f97316, #ea580c); color: white; }
        .btn-npm { background: linear-gradient(135deg, #e11d48, #db2777); color: white; }
        .btn-env { background: linear-gradient(135deg, #f59e0b, #d97706); color: white; }
        .btn-git { background: linear-gradient(135deg, #f97316, #ea580c); color: white; }
        .btn-logs { background: #2d2d2d; color: #d4d4d4; border: 1px solid #3d3d3d; }
        .spa-only, .api-only, .quick-only, .npm-only, .env-only, .git-only { display: none; }
        .spa-only { display: ${this.activeTab === 'spa' ? 'block' : 'none'}; }
        .api-only { display: ${this.activeTab === 'api' ? 'block' : 'none'}; }
        .quick-only { display: ${this.activeTab === 'quick' ? 'block' : 'none'}; }
        .npm-only { display: ${this.activeTab === 'npm' ? 'block' : 'none'}; }
        .env-only { display: ${this.activeTab === 'env' ? 'block' : 'none'}; }
        .git-only { display: ${this.activeTab === 'git' ? 'block' : 'none'}; }
        .env-file { background: #2d2d2d; border-radius: 6px; margin-bottom: 8px; overflow: hidden; }
        .env-file-title { padding: 8px 10px; background: #3d3d3d; font-size: 10px; font-weight: 600; cursor: pointer; display: flex; justify-content: space-between; }
        .env-file-title:hover { background: #4d4d4d; }
        .env-count { font-size: 8px; background: #3B82F6; padding: 2px 6px; border-radius: 8px; }
        .env-vars { padding: 6px 10px; }
        .env-var { display: flex; justify-content: space-between; padding: 3px 0; border-bottom: 1px solid #3d3d3d; font-size: 9px; }
        .env-var:last-child { border-bottom: none; }
        .env-key { color: #22c55e; font-family: monospace; }
        .env-value { color: #888; font-family: monospace; max-width: 120px; overflow: hidden; text-overflow: ellipsis; }
        .env-more { text-align: center; color: #666; font-size: 8px; padding: 2px; }
        .env-create { margin-top: 12px; }
        .git-section { background: #2d2d2d; border-radius: 8px; padding: 14px; }
        .git-title { font-size: 14px; font-weight: 600; color: #fff; margin-bottom: 8px; text-align: center; }
        .git-tip { font-size: 10px; color: #666; text-align: center; margin-bottom: 10px; }
        .git-category { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 600; color: #3B82F6; text-transform: uppercase; margin: 10px 0 6px; padding: 8px 10px; background: #3d3d3d; border-radius: 4px; cursor: pointer; }
        .git-category:hover { background: #4d4d4d; }
        .toggle-icon, .toggle-icon2 { font-size: 10px; }
        .git-commands { display: none; }
        .git-cmd { display: flex; flex-wrap: wrap; align-items: center; padding: 10px; border-bottom: 1px solid #3d3d3d; font-size: 11px; cursor: pointer; gap: 6px; }
        .git-cmd:hover { background: #3d3d3d; }
        .git-cmd:last-child { border-bottom: none; }
        .git-cmd code { background: #1e1e1e; padding: 4px 8px; border-radius: 4px; color: #22c55e; font-family: monospace; font-size: 10px; }
        .git-cmd-info { width: 100%; color: #aaa; font-size: 10px; margin: 6px 0; font-style: italic; }
        .git-cmd-desc { color: #888; font-size: 10px; padding: 0 8px; }
        .git-actions { display: flex; gap: 4px; margin-left: auto; }
        .git-btn-copy, .git-btn-run { background: #3d3d3d; border: none; border-radius: 4px; padding: 5px 8px; cursor: pointer; font-size: 11px; }
        .git-btn-copy:hover { background: #3B82F6; }
        .git-btn-run:hover { background: #22c55e; }
        .git-options { display: none; padding: 6px 0 6px 18px; background: #252525; border-radius: 4px; margin: 6px 0; width: 100%; }
        .git-opt { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid #3d3d3d; font-size: 10px; }
        .git-opt:last-child { border-bottom: none; }
        .git-opt-content { display: flex; flex-direction: column; gap: 3px; flex: 1; }
        .git-opt code { color: #22c55e; font-family: monospace; font-size: 10px; }
        .git-opt-desc { color: #aaa; font-size: 9px; }
        .support-section { background: #2d2d2d; border-radius: 8px; padding: 14px; text-align: center; }
        .support-title { font-size: 14px; font-weight: 600; color: #fff; margin-bottom: 12px; }
        .support-content { font-size: 11px; color: #aaa; margin-bottom: 12px; }
        .support-content p { margin-bottom: 10px; }
        .support-item { display: flex; justify-content: center; align-items: center; gap: 8px; margin: 8px 0; }
        .support-label { color: #888; }
        .support-value { color: #3B82F6; font-family: monospace; }
        .support-footer { font-size: 9px; color: #666; border-top: 1px solid #3d3d3d; padding-top: 10px; }
    </style>
</head>
<body>
    <div class="header"><h1>🚀 DevTools Hub <span style="font-size: 9px; color: #3B82F6;">v3.0</span></h1></div>
    <div class="tabs">
        <button class="tab ${quickActive}" onclick="switchTab('quick')">⚡ Quick</button>
        <button class="tab ${spaActive}" onclick="switchTab('spa')">🎨 SPA</button>
        <button class="tab ${apiActive}" onclick="switchTab('api')">⚙️ API</button>
        <button class="tab ${npmActive}" onclick="switchTab('npm')">📦 NPM</button>
        <button class="tab ${envActive}" onclick="switchTab('env')">🔧 Env</button>
        <button class="tab ${gitActive}" onclick="switchTab('git')">📚 Git</button>
    </div>
    <div class="quick-only">
        <div class="section"><div class="section-title">🚀 Quick Actions</div><div class="btn-grid">
            <button class="btn btn-build" onclick="sendMessage('buildAll')"><span>🔨 Build All</span></button>
            <button class="btn btn-start" onclick="sendMessage('startAll')"><span>▶️ Start All</span></button>
            <button class="btn btn-stop" onclick="sendMessage('stopAll')"><span>⏹️ Stop All</span></button>
            <button class="btn btn-restart" onclick="sendMessage('restartAll')"><span>🔄 Restart All</span></button>
        </div></div>
        <div class="section"><div class="section-title">❤️ Health Check</div>
            <button class="btn btn-health" style="width: 100%;" onclick="sendMessage('checkHealth')"><span>🔍 Check Status</span></button>
        </div>
        <div class="section">${supportSection}</div>
    </div>
    <div class="spa-only">
        <div class="section"><div class="section-title">Angular / SPA</div><div class="path-info">${spaPath}</div><div class="btn-grid">
            <button class="btn btn-build" onclick="sendMessage('buildSpa')"><span>Build</span></button>
            <button class="btn btn-serve" onclick="sendMessage('serveSpa')"><span>Serve</span></button>
            <button class="btn btn-docker" onclick="sendMessage('buildSpaDocker')"><span>Docker Build</span></button>
            <button class="btn btn-push" onclick="sendMessage('pushSpaDocker')"><span>Docker Push</span></button>
        </div><div class="path-info" style="margin-top:6px">${spaDockerTag}</div></div>
    </div>
    <div class="api-only">
        <div class="section"><div class="section-title">ASP.NET Core / API</div><div class="path-info">${apiPath}</div><div class="btn-grid">
            <button class="btn btn-build" onclick="sendMessage('buildApi')"><span>Build</span></button>
            <button class="btn btn-publish" onclick="sendMessage('publishApi')"><span>Publish</span></button>
            <button class="btn btn-docker" onclick="sendMessage('buildApiDocker')"><span>Docker Build</span></button>
            <button class="btn btn-push" onclick="sendMessage('pushApiDocker')"><span>Docker Push</span></button>
        </div><div class="path-info" style="margin-top:6px">${apiDockerTag}</div></div>
    </div>
    <div class="npm-only">
        <div class="section"><div class="section-title">📦 Package Manager</div><div class="path-info">${spaPath}</div><div class="btn-grid">
            <button class="btn btn-npm" onclick="sendMessage('npmInstall')"><span>📥 Install</span></button>
            <button class="btn btn-start" onclick="sendMessage('npmUpdate')"><span>⬆️ Update</span></button>
            <button class="btn btn-publish" onclick="sendMessage('npmOutdated')"><span>⚠️ Outdated</span></button>
            <button class="btn btn-env" onclick="sendMessage('npmAudit')"><span>🛡️ Audit</span></button>
        </div></div>
        <div class="section"><div class="section-title">🧹 Maintenance</div><div class="btn-grid">
            <button class="btn btn-stop" onclick="sendMessage('npmClean')"><span>🗑️ Clean</span></button>
            <button class="btn btn-push" onclick="sendMessage('npmScripts')"><span>📜 Scripts</span></button>
        </div></div>
    </div>
    <div class="env-only">
        <div class="section"><div class="section-title">🔧 Environment Files</div>${envFilesHtml}
            <button class="btn btn-env env-create" style="width: 100%;" onclick="sendMessage('envCreate')"><span>➕ Create .env</span></button>
        </div>
    </div>
    <div class="git-only">
        ${gitCheatSheet}
    </div>
    <div class="section"><button class="btn btn-logs" style="width: 100%;" onclick="sendMessage('showOutput')"><span>📋 Output Logs</span></button></div>
    <script>const vscode=acquireVsCodeApi();function sendMessage(cmd,data){vscode.postMessage({command:cmd,...data})}function switchTab(tab){vscode.postMessage({tab:tab})}</script>
</body>
</html>`;
    }
}
exports.DashboardProvider = DashboardProvider;
//# sourceMappingURL=dashboardProvider.js.map