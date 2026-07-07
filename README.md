# Snake AI Game｜AI 贪吃蛇小游戏

这是一个使用 Vite + React + TypeScript + Canvas 开发的 AI 贪吃蛇小游戏，适合作为“AI 小游戏”方向的课程作业提交。

## 功能特性

- 标准贪吃蛇玩法：开始、暂停、继续、重开、得分、加速、撞墙和自碰撞检测。
- 手动模式支持方向键和 WASD。
- AI 自动游玩模式：使用 BFS 寻找食物路径，并在路径风险较高时选择可生存空间最大的方向。
- 页面展示 AI 当前策略、下一步方向、安全方向数量和是否找到路径。
- 简单、普通、困难三档难度。
- 最高分通过 localStorage 保存。

## 技术栈

- Vite
- React
- TypeScript
- HTML Canvas
- localStorage

## AI 策略说明

AI 会优先使用 BFS 从蛇头寻找食物的最短路径。找到路径后会检查下一步是否安全；如果路径不可用或存在风险，就会计算每个安全方向后续可到达的自由空间，选择空间最大的方向作为兜底策略。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## GitHub Pages 部署

```bash
npm run deploy
```

## 项目截图

截图建议放在 `docs/screenshots/` 目录：

- `docs/screenshots/home.png`
- `docs/screenshots/ai-mode.png`
- `docs/screenshots/game-over.png`

## GitHub 地址

仓库地址：https://github.com/<你的GitHub用户名>/ai-snake-game

## 在线预览

GitHub Pages：https://<你的GitHub用户名>.github.io/ai-snake-game/

## 从零到 GitHub 的提交流程

```bash
git init
git add .
git commit -m "feat: complete snake ai game"
gh repo create ai-snake-game --public --source=. --remote=origin --push
```

如果没有 GitHub CLI，可以先在 GitHub 手动创建空仓库，再执行：

```bash
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/ai-snake-game.git
git push -u origin main
```

## 提交给老师的内容模板

```text
姓名：王恩瑞
项目类型：AI 小游戏
项目名称：AI 贪吃蛇小游戏
GitHub 地址：https://github.com/<你的GitHub用户名>/ai-snake-game
在线预览地址：https://<你的GitHub用户名>.github.io/ai-snake-game/
项目简介：本项目使用 Vite、React、TypeScript 和 Canvas 实现贪吃蛇小游戏，并加入基于 BFS 寻路和安全方向判断的 AI 自动游玩模式。
```
