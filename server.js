// C 语言练习网站后端服务
const http = require("http");
const fs = require("fs");
const path = require("path");
const { topics, problems } = require("../data/problems.js");
const { judge } = require("./judge.js");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "..", "public");

// WorkBuddy 云服务 publicConfig（供前端 SDK 初始化）
// 密钥通过环境变量注入，避免硬编码泄露到代码仓库
const CLOUD_CONFIG = {
  endpoint: process.env.CLOUD_ENDPOINT || "https://c-language-lab-61105.app.workbuddy.host",
  oauthRelayBaseUrl:
    process.env.CLOUD_OAUTH_RELAY ||
    "https://www.workbuddy.cn/v2/as/genie-baas/oauth",
  publishableKey: process.env.CLOUD_PUBLISHABLE_KEY || "",
};

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function sendJSON(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => {
      data += c;
      if (data.length > 2 * 1024 * 1024) {
        reject(new Error("请求体过大"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  // 静态文件服务
  if (req.method === "GET" && !pathname.startsWith("/api/")) {
    let filePath = pathname === "/" ? "/index.html" : pathname;
    filePath = path.join(PUBLIC_DIR, filePath);
    // 防止路径穿越
    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    const ext = path.extname(filePath);
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(content);
    });
    return;
  }

  // API: 获取云服务配置（供前端 SDK 初始化）
  if (req.method === "GET" && pathname === "/api/config") {
    sendJSON(res, 200, CLOUD_CONFIG);
    return;
  }

  // API: 获取题目列表（主题 → 知识点 → 题目 两层结构）
  if (req.method === "GET" && pathname === "/api/problems") {
    // 返回主题列表、知识点及题目（不含测试用例，防止作弊查看答案）
    const result = topics.map((topic) => {
      const kps = [];
      const kpMap = {};
      for (const p of problems) {
        if (p.topic !== topic.name) continue;
        if (!kpMap[p.knowledgePoint]) {
          kpMap[p.knowledgePoint] = [];
          kps.push(p.knowledgePoint);
        }
        kpMap[p.knowledgePoint].push({
          id: p.id,
          title: p.title,
          difficulty: p.difficulty,
        });
      }
      return {
        name: topic.name,
        subtitle: topic.subtitle,
        icon: topic.icon,
        description: topic.description,
        knowledgePoints: kps.map((kp) => ({
          name: kp,
          problems: kpMap[kp],
        })),
      };
    });
    sendJSON(res, 200, { topics: result, total: problems.length });
    return;
  }

  // API: 获取单个题目详情（含示例，不含隐藏测试用例）
  if (req.method === "GET" && pathname === "/api/problem") {
    const id = parseInt(url.searchParams.get("id"), 10);
    const p = problems.find((x) => x.id === id);
    if (!p) {
      sendJSON(res, 404, { error: "题目不存在" });
      return;
    }
    sendJSON(res, 200, {
      id: p.id,
      topic: p.topic,
      knowledgePoint: p.knowledgePoint,
      title: p.title,
      difficulty: p.difficulty,
      description: p.description,
      inputDesc: p.inputDesc,
      outputDesc: p.outputDesc,
      samples: p.samples,
      hint: p.hint,
      testCount: p.tests.length,
    });
    return;
  }

  // API: 判题
  if (req.method === "POST" && pathname === "/api/judge") {
    let body;
    try {
      body = await readBody(req);
    } catch (e) {
      sendJSON(res, 400, { error: e.message });
      return;
    }
    let params;
    try {
      params = JSON.parse(body);
    } catch (e) {
      sendJSON(res, 400, { error: "无效的 JSON" });
      return;
    }
    const { code, problemId } = params;
    if (!code || typeof code !== "string") {
      sendJSON(res, 400, { error: "缺少代码" });
      return;
    }
    const p = problems.find((x) => x.id === problemId);
    if (!p) {
      sendJSON(res, 404, { error: "题目不存在" });
      return;
    }
    const result = await judge(code, p.tests);
    sendJSON(res, 200, result);
    return;
  }

  // AI 答疑已改为前端直连大模型（WorkBuddy 云服务 LLM API），无需后端代理

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, () => {
  console.log(`C 语言练习网站已启动: http://localhost:${PORT}`);
});
