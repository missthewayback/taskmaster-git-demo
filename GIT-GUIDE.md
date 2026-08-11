# TaskMaster - Git 分支与协作教学报告

> 生成时间：2026-08-11 | 完整演示 Git Flow 工作流

---

## 项目概述

TaskMaster 是一个简单的命令行任务管理器，作为 Git 分支与团队协作的教学演示项目。
本项目通过完整的分支操作链路，展示了真实团队协作中 Git 的使用方式。

### 技术栈
- Node.js CLI 应用
- Git 版本控制（演示了完整 Git Flow）

---

## 一、Git 分支拓扑图

```
*   192784f (HEAD -> develop) merge: release/v1.0.0 → develop
|\
| | *   5b63c4e (tag: v1.0.0, main) merge: release/v1.0.0 → main
| | |\
| | |/
| |/|
| * | ea80164 (release/v1.0.0) release: v1.0.0
|/ /
* |   24ee2a3 merge: hotfix/readme-fix → develop
|\ \
* \ \   e8acdab merge: feature/export → develop (PR #4) ⚡冲突已解决
|\ \ \
| * | | 711410c (feature/export) feat: add export
* | | | f699edc feat: add help command (develop 并行修改)
|/ / /
* | |   3f025b6 merge: feature/delete-task → develop (PR #3) ⚡冲突已解决
|\ \ \
| * | | 1333369 feat: add completeTask()
| * | | 3d798dc feat: implement deleteTask()
* | | |   86a1e8f merge: feature/list-tasks → develop (PR #2) ⚡冲突已解决
|\ \ \ \
| * | | | f4a84aa (feature/list-tasks) feat: implement listTasks()
| |/ / /
* | | |   71ab3ad merge: feature/add-task → develop (PR #1)
|\ \ \ \
| |/ / /
|/| | |
| * | | 07e3408 (feature/add-task) feat: implement addTask()
|/ / /
* | | 24133e3 feat: core module skeleton (develop)
| | * 895e6e1 merge: hotfix/readme-fix → main
| |/|
|/|/
| * 8215608 (hotfix/readme-fix) hotfix: LICENSE + .gitignore
|/
* e86b6b3 chore: initial project scaffold (main)
```

---

## 二、分支策略说明

本项目采用 **Git Flow** 模型，包含以下分支类型：

| 分支类型 | 命名规范 | 用途 | 来源 | 合并到 |
|---------|---------|------|------|--------|
| **main** | `main` | 生产环境代码，只接受 release 和 hotfix | - | - |
| **develop** | `develop` | 开发主线，所有 feature 集成地 | main | - |
| **feature** | `feature/*` | 新功能开发 | develop | develop |
| **hotfix** | `hotfix/*` | 紧急生产修复 | main | main + develop |
| **release** | `release/*` | 发布准备（版本号、最终测试） | develop | main + develop |

---

## 三、完整操作流程回顾

### Phase 1: 项目初始化 (main)
```bash
git init
git add -A
git commit -m "chore: initial project scaffold"
git branch -m master main
```
在 main 分支上创建了项目脚手架：`package.json`、`.gitignore`、`README.md`、`src/index.js`。

---

### Phase 2: 创建 develop 分支
```bash
git checkout -b develop main
# 添加核心模块骨架
git commit -m "feat: add core task data module"
```
develop 是开发主线，所有新功能都从这里分支出去，最终合并回来。

---

### Phase 3: 并行 Feature 开发

**三个 feature 分支从 develop 并行创建：**

```bash
# 开发者 A: 实现添加任务
git checkout -b feature/add-task develop
# 编码...
git commit -m "feat: implement addTask()"

# 开发者 B: 实现列出任务
git checkout -b feature/list-tasks develop
# 编码...
git commit -m "feat: implement listTasks()"

# 开发者 C: 实现删除+完成任务（2次提交）
git checkout -b feature/delete-task develop
# 编码...
git commit -m "feat: implement deleteTask()"
git commit -m "feat: add completeTask()"
```

> **关键点**：每个 feature 分支只做一件事。feature/delete-task 有 2 个 commit，展示了 feature 分支可以包含多次提交。

---

### Phase 4: Feature 合并到 develop（含冲突解决）

```bash
# PR #1: 合并 add-task（无冲突）
git checkout develop
git merge --no-ff feature/add-task -m "merge: feature/add-task → develop (PR #1)"

# PR #2: 合并 list-tasks（⚠️ 冲突！）
git merge --no-ff feature/list-tasks -m "merge: feature/list-tasks → develop (PR #2)"
# 冲突出现在: src/tasks.js 和 src/index.js
# 原因: 两个分支修改了同一区域（module.exports 和 switch 语句）
# 解决: 手动合并，保留两边代码
git add -A
git commit -m "merge: feature/list-tasks → develop (PR #2) — conflicts resolved"

# PR #3: 合并 delete-task（⚠️ 再次冲突！）
git merge --no-ff feature/delete-task -m "merge: feature/delete-task → develop (PR #3)"
# 同样冲突，手动解决后提交
```

> **`--no-ff` 标志**：即使在可以快进（fast-forward）的情况下也创建 merge commit。这保留了"这个功能是一个独立分支"的历史信息，便于追溯和回滚。

**冲突解决经验**：
- 冲突不是错误——是 Git 提醒你"两个人的修改有交集，需要你来决定最终版本"
- 解决后运行 `git add` 标记冲突已解决，然后 `git commit` 完成合并

---

### Phase 5: 并行开发冲突（更真实场景）

这模拟了"你在 feature 上开发时，develop 也被人更新了"：

```bash
# 你从 develop 创建 feature/export
git checkout -b feature/export develop
# 实现导出功能...
git commit -m "feat: add export tasks to JSON/CSV"

# 同时，另一个开发者在 develop 上提交了 help 命令
git checkout develop
# 实现 help 命令...
git commit -m "feat: add help command and bump version to v0.2.0"

# 你合并 feature/export 回 develop 时——冲突！
git checkout develop
git merge --no-ff feature/export
# ⚠️ 冲突: index.js 的多个位置都被两边修改了
# 解决: 保留 help + export 两个 case，合并可用命令列表
git add -A
git commit -m "merge: feature/export → develop (PR #4) — conflicts resolved"
```

> **团队经验**：经常 `git pull` develop 并 rebase 你的 feature 分支，可以减少合并时的冲突量。

---

### Phase 6: Hotfix 紧急修复

```bash
# 生产环境发现 bug：缺少 LICENSE 文件，.gitignore 不完整
git checkout -b hotfix/readme-fix main    # 从 main 创建！
# 修复...
git commit -m "hotfix: add LICENSE file and expand .gitignore"

# 合并到 main（生产修复）
git checkout main
git merge --no-ff hotfix/readme-fix

# 合并到 develop（同步修复，避免下次发布时丢失）
git checkout develop
git merge --no-ff hotfix/readme-fix
```

> **关键**：Hotfix 从 main 分支出来（因为这是生产代码），修复后**必须同时合并到 main 和 develop**，否则下次发布时 bug 会重新出现！

---

### Phase 7: Release 发布

```bash
# 从 develop 创建 release 分支
git checkout -b release/v1.0.0 develop

# 发布前准备：更新版本号、最终检查
# 修改 package.json: 0.1.0 → 1.0.0
# 修改 src/index.js: v0.2.0 → v1.0.0
git commit -m "release: v1.0.0 — bump version, finalize for production"

# 合并到 main（发布到生产）
git checkout main
git merge --no-ff release/v1.0.0

# 打标签
git tag -a v1.0.0 -m "Release v1.0.0"

# 合并回 develop（确保 develop 也有版本号更新）
git checkout develop
git merge --no-ff release/v1.0.0
```

> **为什么合并回 develop？** develop 也需要知道版本号已经更新了，否则下一个 feature 可能还在用旧版本号。

---

## 四、Git 命令速查表

### 分支操作
| 命令 | 说明 |
|------|------|
| `git branch` | 查看本地分支 |
| `git branch -a` | 查看所有分支（含远程） |
| `git checkout -b <name>` | 创建并切换到新分支 |
| `git checkout -b <name> <base>` | 从指定分支创建新分支 |
| `git branch -d <name>` | 删除分支（已合并） |
| `git branch -D <name>` | 强制删除分支 |
| `git switch <name>` | 切换分支（Git 2.23+） |

### 合并操作
| 命令 | 说明 |
|------|------|
| `git merge <branch>` | 合并指定分支到当前分支 |
| `git merge --no-ff <branch>` | 强制创建 merge commit |
| `git merge --squash <branch>` | 压缩为一个 commit 合并 |
| `git rebase <branch>` | 变基（线性历史） |
| `git merge --abort` | 取消正在进行的合并 |

### 冲突处理
| 命令 | 说明 |
|------|------|
| `git status` | 查看冲突文件 |
| `git diff` | 查看冲突细节 |
| `git add <file>` | 标记冲突已解决 |
| `git commit` | 完成合并 |

### 标签操作
| 命令 | 说明 |
|------|------|
| `git tag` | 列出所有标签 |
| `git tag -a v1.0.0 -m "msg"` | 创建附注标签 |
| `git tag -d v1.0.0` | 删除本地标签 |
| `git push --tags` | 推送所有标签到远程 |

### 历史查看
| 命令 | 说明 |
|------|------|
| `git log --oneline --graph --all` | 彩色分支图 |
| `git log --oneline --graph --decorate` | 含标签/分支引用 |
| `git reflog` | 查看所有操作历史（救命命令） |

---

## 五、团队协作黄金法则

1. **main 分支永远可部署**——不直接在 main 上开发
2. **feature 分支短命**——完成即合并，合并即删除
3. **commit 要原子化**——一个 commit 做一件事，描述清晰
4. **合并前先 pull**——减少冲突
5. **hotfix 必须双合并**——main + develop 都要收到修复
6. **用 `--no-ff` 保留分支历史**——便于追溯功能来源
7. **打 tag 标记发布点**——`git tag` 是免费的，多用

---

## 六、项目文件结构

```
project/
├── .gitignore          # Git 忽略规则
├── LICENSE             # MIT 许可证
├── README.md           # 项目说明
├── package.json        # Node.js 项目配置
└── src/
    ├── index.js        # CLI 入口 + 命令分发（add/list/delete/done/help/export）
    ├── tasks.js        # 任务数据层（CRUD 操作）
    └── export.js       # 导出功能（JSON/CSV）
```

---

## 七、提交信息规范

本项目使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

| 前缀 | 用途 |
|------|------|
| `feat:` | 新功能 |
| `fix:` | Bug 修复 |
| `chore:` | 杂项（构建、依赖等） |
| `release:` | 发布准备 |
| `hotfix:` | 紧急修复 |
| `merge:` | 分支合并 |
