# C 语言练习网站（C Language Lab）

一个面向 C 语言学习者的在线练习网站，具备主题化知识体系、真实编译判题和 AI 编程助手。

## ✨ 功能特性

- **主题化知识体系**：4 大主题（基础入门 / 流程控制 / 复合类型 / 高级特性）→ 10 个知识点，向下罗列的学习路径
- **分层次题库**：每个知识点包含 **3 道基础 + 1 道中档 + 1 道进阶**，共 50 道题
- **真实编译判题**：后端调用本机 `gcc` 编译并运行代码，结果精确分类：
  - ✅ AC（通过）
  - ❌ CE（编译错误）
  - ❌ WA（答案错误）
  - ❌ PE（格式错误）
- **AI 编程助手**：每个答题区旁配独立 AI 聊天框，出错时自动分析并给出启发式指导（可接入大模型）
- **苹果液态玻璃 UI**：毛玻璃质感、动态光晕背景、柔和阴影
- **代码编辑器**：语法高亮 + C 语言自动格式化（自动缩进、大括号对齐、括号自动闭合）

## 🚀 快速开始

### 环境要求

- Node.js >= 14
- GCC（C 编译器，用于判题）

### 安装与运行

```bash
# 进入项目目录
cd c-language-lab

# 启动服务（默认端口 3000）
npm start
# 或
node server/server.js
```

启动后访问 <http://localhost:3000>。

## 🔑 配置 AI 助手（可选）

AI 编程助手需要接入 WorkBuddy 云服务大模型。默认（无密钥）时判题等功能仍可正常使用，仅 AI 对话不可用。

1. 复制环境变量示例文件：

   ```bash
   cp .env.example .env
   ```

2. 编辑 `.env`，填入你的云服务配置：

   ```
   CLOUD_ENDPOINT=https://your-app.app.workbuddy.host
   CLOUD_OAUTH_RELAY=https://www.workbuddy.cn/v2/as/genie-baas/oauth
   CLOUD_PUBLISHABLE_KEY=your_publishable_key_here
   ```

   > 注意：`.env` 已在 `.gitignore` 中忽略，不会被提交到仓库。

3. 加载环境变量后启动：

   ```bash
   export $(cat .env | xargs) && npm start
   ```

## 📁 项目结构

```
c-language-lab/
├── data/
│   └── problems.js          # 题库（4 主题 × 10 知识点 × 5 题 = 50 题）
├── server/
│   ├── server.js            # 静态服务 + API 路由
│   └── judge.js             # gcc 编译判题引擎
├── public/
│   ├── index.html           # 页面结构
│   ├── style.css            # 液态玻璃样式
│   └── app.js               # 前端交互 + 编辑器 + AI 聊天
├── .env.example             # 环境变量示例
├── .gitignore
└── package.json
```

## 📝 判题原理

判题引擎将用户代码编译为可执行文件，对每个测试用例运行并比对输出，比对顺序：

1. 精确一致 → AC
2. 忽略行尾空格 → AC
3. 忽略末尾换行（宽容处理）→ AC
4. 内容一致但格式（空格/换行）不符 → PE（格式错误）
5. 其余 → WA（答案错误）

编译失败则返回 CE（编译错误）。

## 📄 License

MIT
