// ============ C 语言练习网站前端逻辑 ============

// 状态
let topicsData = [];
let allProblems = [];
let currentProblem = null;
let currentJudgeResult = null;
let solvedIds = new Set(JSON.parse(localStorage.getItem("clab-solved") || "[]"));
let expandedKp = null; // 当前展开的知识点

// 大模型客户端
let cloud = null;
let llmModel = null;
let conversationId = null; // 每题一个独立对话

// 默认代码模板
const defaultCode = `#include <stdio.h>

int main() {
    // 在此编写你的代码
    return 0;
}
`;

// ============ DOM 引用 ============
const homeView = document.getElementById("home-view");
const detailView = document.getElementById("detail-view");
const topicList = document.getElementById("topic-list");
const pTitle = document.getElementById("p-title");
const pDifficulty = document.getElementById("p-difficulty");
const pDescription = document.getElementById("p-description");
const pInput = document.getElementById("p-input");
const pOutput = document.getElementById("p-output");
const pSamples = document.getElementById("p-samples");
const crumb = document.getElementById("crumb");
const codeEditor = document.getElementById("code-editor");
const codeHighlight = document.getElementById("code-highlight");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");
const resultBox = document.getElementById("result-box");
const backBtn = document.getElementById("back-btn");
const aiMessages = document.getElementById("ai-messages");
const aiInput = document.getElementById("ai-input");
const aiSendBtn = document.getElementById("ai-send-btn");
const aiModelLabel = document.getElementById("ai-model-label");
const statSolved = document.getElementById("stat-solved");
const statTotal = document.getElementById("stat-total");

// ============ 初始化 ============
async function init() {
  // 1. 初始化大模型客户端
  await initLLM();
  // 2. 加载题目数据
  await loadProblems();
}

async function initLLM() {
  try {
    // 获取云服务配置
    const cfgRes = await fetch("/api/config");
    const cfg = await cfgRes.json();

    if (window.WorkBuddyCloud) {
      cloud = window.WorkBuddyCloud.createWorkBuddyCloud({
        endpoint: cfg.endpoint,
        oauthRelayBaseUrl: cfg.oauthRelayBaseUrl,
        publishableKey: cfg.publishableKey,
      });

      // 获取模型列表
      const models = await cloud.llm.models.list();
      const available = models.filter((m) => m.disabled !== true);
      if (available.length > 0) {
        llmModel = available[0];
        aiModelLabel.textContent = llmModel.name || llmModel.id || "大模型在线";
      } else {
        aiModelLabel.textContent = "模型加载中";
      }
    } else {
      aiModelLabel.textContent = "SDK 未加载";
    }
  } catch (e) {
    aiModelLabel.textContent = "AI 暂不可用";
    console.error("LLM init failed:", e);
  }
}

async function loadProblems() {
  const res = await fetch("/api/problems");
  const data = await res.json();
  topicsData = data.topics;
  allProblems = [];
  for (const t of topicsData) {
    for (const kp of t.knowledgePoints) {
      for (const p of kp.problems) {
        allProblems.push(p);
      }
    }
  }
  statTotal.textContent = data.total;
  updateStats();
  renderTopicList();
}

function updateStats() {
  statSolved.textContent = solvedIds.size;
}

// ============ 渲染主页：主题 → 知识点 向下罗列 ============
function renderTopicList() {
  topicList.innerHTML = "";
  topicsData.forEach((topic, ti) => {
    const section = document.createElement("div");
    section.className = "topic-section";

    // 主题进度统计
    const topicProblems = [];
    topic.knowledgePoints.forEach((kp) => kp.problems.forEach((p) => topicProblems.push(p)));
    const solvedCount = topicProblems.filter((p) => solvedIds.has(p.id)).length;

    section.innerHTML = `
      <div class="topic-header glass">
        <div class="topic-icon">${topic.icon}</div>
        <div class="topic-header-text">
          <div class="topic-name">${topic.name}</div>
          <div class="topic-subtitle">${topic.subtitle}</div>
          <div class="topic-desc">${topic.description}</div>
        </div>
        <div class="topic-progress">
          <div class="progress-ring">${solvedCount}/${topicProblems.length}</div>
        </div>
      </div>
    `;

    // 知识点网格
    const grid = document.createElement("div");
    grid.className = "kp-grid";

    topic.knowledgePoints.forEach((kp) => {
      const card = document.createElement("div");
      card.className = "kp-card";
      const kpSolved = kp.problems.filter((p) => solvedIds.has(p.id)).length;
      card.innerHTML = `
        <div class="kp-card-head">
          <span class="kp-name">${kp.name}</span>
          <span class="kp-count-badge">${kp.problems.length} 题</span>
        </div>
        <div class="kp-diff-row">
          <span class="diff-pill 基础">基础 ×3</span>
          <span class="diff-pill 中档">中档 ×1</span>
          <span class="diff-pill 进阶">进阶 ×1</span>
        </div>
        ${kpSolved > 0 ? `<div class="kp-solved-hint">✓ 已通过 ${kpSolved}/${kp.problems.length}</div>` : ""}
      `;
      card.addEventListener("click", () => toggleKp(topic, kp, card));
      grid.appendChild(card);
    });

    section.appendChild(grid);
    topicList.appendChild(section);
  });
}

// 点击知识点：展开/收起题目列表
function toggleKp(topic, kp, card) {
  const key = topic.name + "::" + kp.name;
  if (expandedKp === key) {
    // 收起
    expandedKp = null;
    const existing = card.querySelector(".kp-problem-list");
    if (existing) existing.remove();
    return;
  }
  expandedKp = key;
  // 移除其他展开的列表
  document.querySelectorAll(".kp-problem-list").forEach((el) => el.remove());

  const list = document.createElement("div");
  list.className = "kp-problem-list";
  list.innerHTML = `<div class="kp-problem-list-inner"></div>`;
  const inner = list.querySelector(".kp-problem-list-inner");

  kp.problems.forEach((p) => {
    const item = document.createElement("div");
    item.className = "problem-item";
    const solved = solvedIds.has(p.id);
    item.innerHTML = `
      <div class="problem-item-top">
        <span class="problem-item-title">${p.title}</span>
        <span class="diff-tag ${p.difficulty}">${p.difficulty}</span>
      </div>
      ${solved ? '<span class="solved-dot">✓ 已通过</span>' : ""}
    `;
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      openProblem(p.id);
    });
    inner.appendChild(item);
  });

  card.appendChild(list);
  // 滚动到展开位置
  list.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ============ 打开题目 ============
async function openProblem(id) {
  const res = await fetch(`/api/problem?id=${id}`);
  const p = await res.json();
  currentProblem = p;
  currentJudgeResult = null;
  conversationId = null; // 新题目新对话
  resultBox.style.display = "none";
  resultBox.innerHTML = "";

  crumb.textContent = `${p.topic} / ${p.knowledgePoint}`;
  pTitle.textContent = p.title;
  pDifficulty.textContent = p.difficulty;
  pDifficulty.className = "badge " + p.difficulty;
  pDescription.textContent = p.description;
  pInput.textContent = p.inputDesc;
  pOutput.textContent = p.outputDesc;

  // 渲染示例
  pSamples.innerHTML = "";
  p.samples.forEach((s, i) => {
    const div = document.createElement("div");
    div.className = "sample";
    div.innerHTML = `
      <div class="sample-label">示例 ${i + 1}</div>
      <div class="sample-pre">输入：${s.input || "(无)"}\n输出：${s.output}</div>
    `;
    pSamples.appendChild(div);
  });

  // 设置代码编辑器
  codeEditor.value = defaultCode;
  highlightCode();

  // 切换视图
  homeView.style.display = "none";
  detailView.style.display = "flex";
  detailView.scrollTop = 0;

  // 重置 AI 聊天
  resetAiChat();
  addAiMessage(`你好！这道题是「${p.title}」。开始编写代码吧，提交后如果出错，我会自动帮你分析。`, "ai");

  updateStats();
}

// ============ 语法高亮 ============
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightCode() {
  let code = codeEditor.value;
  let html = escapeHtml(code);

  // 语法高亮（注释 → 字符串 → 预处理 → 关键字 → 数字 → 函数）
  html = html.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, '<span class="tok-com">$1</span>');
  html = html.replace(/("(?:\\.|[^"\\])*")/g, '<span class="tok-str">$1</span>');
  html = html.replace(/^(#include\s*&lt;[^&]+&gt;|#\w+.*)$/gm, '<span class="tok-macro">$&</span>');
  const keywords = /\b(if|else|for|while|do|switch|case|break|continue|return|int|float|double|char|void|long|short|unsigned|signed|const|struct|typedef|sizeof|static|extern|enum|union|default|goto|auto|register|volatile|inline|_Bool)\b/g;
  html = html.replace(keywords, '<span class="tok-kw">$1</span>');
  html = html.replace(/\b(\d+\.?\d*)\b/g, '<span class="tok-num">$1</span>');
  html = html.replace(/\b([a-zA-Z_]\w*)\s*(?=\()/g, '<span class="tok-func">$1</span>');

  // 关键修复：末尾补一个换行占位，保证 pre 与 textarea 行数一致，
  // 避免 textarea 末尾换行时多出一行导致错位
  html += "\n";

  codeHighlight.innerHTML = html;
  codeHighlight.scrollTop = codeEditor.scrollTop;
  codeHighlight.scrollLeft = codeEditor.scrollLeft;
}

codeEditor.addEventListener("input", highlightCode);
codeEditor.addEventListener("scroll", () => {
  codeHighlight.scrollTop = codeEditor.scrollTop;
  codeHighlight.scrollLeft = codeEditor.scrollLeft;
});
// 缩进单位（4 个空格，符合 C 语言惯例）
const INDENT = "    ";

// 获取光标所在行前导空白（缩进）
function getLineIndent(text, lineStart) {
  let i = lineStart;
  while (i < text.length && (text[i] === " " || text[i] === "\t")) i++;
  return text.substring(lineStart, i);
}

// 将字符串中的空格缩进替换为 tab（仅用于统计）—— 实际上保留空格
function countIndentLevels(indent) {
  // 空格数 / 4 得到缩进层级（近似），兼容 tab
  let level = 0;
  for (const ch of indent) {
    if (ch === "\t") level++;
    else if (ch === " ") level += 0.25;
  }
  return Math.round(level);
}

// 对选中区域整体增加/减少一级缩进
function indentBlock(delta) {
  const start = codeEditor.selectionStart;
  const end = codeEditor.selectionEnd;
  const value = codeEditor.value;

  // 找到选区覆盖的完整行范围
  let lineStart = value.lastIndexOf("\n", start - 1) + 1;
  let lineEnd = value.indexOf("\n", end);
  if (lineEnd === -1) lineEnd = value.length;

  const block = value.substring(lineStart, lineEnd);
  const lines = block.split("\n");

  let newBlock;
  if (delta > 0) {
    newBlock = lines.map((l) => INDENT + l).join("\n");
  } else {
    newBlock = lines
      .map((l) => {
        if (l.startsWith(INDENT)) return l.slice(INDENT.length);
        if (l.startsWith("\t")) return l.slice(1);
        return l;
      })
      .join("\n");
  }

  const newValue = value.substring(0, lineStart) + newBlock + value.substring(lineEnd);
  codeEditor.value = newValue;

  // 调整选区
  codeEditor.selectionStart = lineStart;
  codeEditor.selectionEnd = lineStart + newBlock.length;
  highlightCode();
}

codeEditor.addEventListener("keydown", (e) => {
  const start = codeEditor.selectionStart;
  const end = codeEditor.selectionEnd;
  const value = codeEditor.value;
  const hasSelection = start !== end;

  // ---------- Tab / Shift+Tab：缩进 / 反缩进 ----------
  if (e.key === "Tab") {
    e.preventDefault();
    if (hasSelection) {
      // 多行选中：整体缩进 / 反缩进
      if (e.shiftKey) indentBlock(-1);
      else indentBlock(1);
    } else {
      // 单行光标：插入 4 空格（Shift+Tab 删除前导缩进）
      if (e.shiftKey) {
        const lineStart = value.lastIndexOf("\n", start - 1) + 1;
        const indent = getLineIndent(value, lineStart);
        if (start - lineStart <= indent.length && indent.length > 0) {
          const remove = Math.min(4, start - lineStart);
          codeEditor.value = value.substring(0, start - remove) + value.substring(start);
          codeEditor.selectionStart = codeEditor.selectionEnd = start - remove;
          highlightCode();
        }
      } else {
        codeEditor.value = value.substring(0, start) + INDENT + value.substring(end);
        codeEditor.selectionStart = codeEditor.selectionEnd = start + INDENT.length;
        highlightCode();
      }
    }
    return;
  }

  // ---------- Enter：自动缩进 + 大括号对齐 ----------
  if (e.key === "Enter") {
    e.preventDefault();
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const currentLine = value.substring(lineStart, start);
    const currentIndent = getLineIndent(value, lineStart);
    // 当前行去掉缩进后的实际代码
    const trimmed = currentLine.slice(currentIndent.length);

    // 判断当前行是否以 { 结尾（需要加深一级缩进）
    let nextIndent = currentIndent;
    if (/\{\s*$/.test(trimmed)) {
      nextIndent = currentIndent + INDENT;
    }

    // 判断当前行是否以 } 结尾，且下一行可能是 else/while 等
    let insertText = "\n" + nextIndent;

    // 大括号自动对齐：如果当前行以 { 结尾，且光标紧跟在 { 后，
    // 自动补全闭合大括号并让光标居中（Allman 风格）
    if (/\{\s*$/.test(trimmed)) {
      insertText = "\n" + nextIndent + "\n" + currentIndent + "}";
      // 光标落在中间行缩进处
      const insertAt = start;
      codeEditor.value = value.substring(0, insertAt) + insertText + value.substring(end);
      codeEditor.selectionStart = codeEditor.selectionEnd = insertAt + 1 + nextIndent.length;
      highlightCode();
      return;
    }

    // 普通换行：带当前缩进（若上一行以 { 结尾则已加一级）
    codeEditor.value = value.substring(0, start) + insertText + value.substring(end);
    codeEditor.selectionStart = codeEditor.selectionEnd = start + insertText.length;
    highlightCode();
    return;
  }

  // ---------- 自动闭合括号 ----------
  const pairs = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  if (e.key in pairs && !hasSelection) {
    e.preventDefault();
    const open = e.key;
    const close = pairs[open];
    codeEditor.value = value.substring(0, start) + open + close + value.substring(end);
    codeEditor.selectionStart = codeEditor.selectionEnd = start + 1;
    highlightCode();
    return;
  }

  // ---------- 输入右括号时跳过已存在的右括号 ----------
  if (e.key === ")" || e.key === "]" || e.key === "}" || e.key === '"' || e.key === "'") {
    if (!hasSelection && value[start] === e.key) {
      e.preventDefault();
      codeEditor.selectionStart = codeEditor.selectionEnd = start + 1;
      return;
    }
  }
});

// ============ 提交判题 ============
submitBtn.addEventListener("click", async () => {
  if (!currentProblem) return;
  const code = codeEditor.value;
  if (!code.trim()) {
    showResult("CE", "编译错误", "代码为空，请先编写你的 C 代码。", []);
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="btn-icon">⏳</span> 判题中...';
  resultBox.style.display = "block";
  resultBox.innerHTML = '<div class="result-msg">正在编译运行你的代码...</div>';

  try {
    const res = await fetch("/api/judge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, problemId: currentProblem.id }),
    });
    const result = await res.json();
    currentJudgeResult = result;
    displayResult(result);

    if (result.status === "AC") {
      solvedIds.add(currentProblem.id);
      localStorage.setItem("clab-solved", JSON.stringify([...solvedIds]));
      updateStats();
    }
  } catch (e) {
    showResult("CE", "系统错误", "判题服务出错：" + e.message, []);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span class="btn-icon">✓</span> 确认提交';
  }
});

function displayResult(result) {
  const statusClass = result.status;
  const statusText = result.statusText;
  let html = `
    <div class="result-status ${statusClass}">
      <span class="status-dot"></span>
      ${statusText}
    </div>
  `;

  if (result.status === "CE") {
    html += `<div class="result-msg">${escapeHtml(result.message || "")}</div>`;
  } else {
    const passedCount = result.testResults.filter((r) => r.passed).length;
    const totalCount = result.testResults.length;
    html += `<div class="result-msg">通过 ${passedCount}/${totalCount} 个测试用例</div>`;
    if (result.message) {
      html += `<div class="result-msg" style="margin-top:6px;">${escapeHtml(result.message)}</div>`;
    }
    html += '<div class="result-cases">';
    result.testResults.forEach((r) => {
      if (r.passed) {
        html += `<div class="case-item pass">✓ 用例 ${r.index + 1}：通过</div>`;
      } else {
        html += `<div class="case-item fail">✗ 用例 ${r.index + 1}：${r.errorType || "未通过"}</div>`;
        html += `<div class="case-item fail">  输入：${escapeHtml(r.input.replace(/\n/g, " "))}</div>`;
        html += `<div class="case-item fail">  你的输出：${escapeHtml((r.actual || "(空)").replace(/\n/g, " "))}</div>`;
        html += `<div class="case-item fail">  预期输出：${escapeHtml(r.expected.replace(/\n/g, " "))}</div>`;
      }
    });
    html += "</div>";
  }

  resultBox.innerHTML = html;
  resultBox.style.display = "block";

  // 出错时自动触发 AI 分析
  if (result.status !== "AC") {
    autoAiAnalyze(result);
  }
}

function showResult(status, text, msg, cases) {
  currentJudgeResult = { status, statusText: text, message: msg, testResults: cases };
  displayResult(currentJudgeResult);
}

// ============ 重置代码 ============
resetBtn.addEventListener("click", () => {
  codeEditor.value = defaultCode;
  highlightCode();
  resultBox.style.display = "none";
  currentJudgeResult = null;
});

// ============ 返回列表 ============
backBtn.addEventListener("click", () => {
  detailView.style.display = "none";
  homeView.style.display = "flex";
  currentProblem = null;
  renderTopicList(); // 刷新进度
});

// ============ AI 聊天（大模型驱动） ============
function resetAiChat() {
  aiMessages.innerHTML = "";
}

function addAiMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = "msg " + sender;
  const name = sender === "user" ? "我" : "AI 助手";
  msg.innerHTML = `<div class="msg-name">${name}</div><div class="bubble"></div>`;
  const bubble = msg.querySelector(".bubble");
  aiMessages.appendChild(msg);
  aiMessages.scrollTop = aiMessages.scrollHeight;

  bubble.innerHTML = renderMarkdown(text);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return bubble;
}

function renderMarkdown(text) {
  let html = escapeHtml(text);
  html = html.replace(/```([\s\S]*?)```/g, '<pre>$1</pre>');
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/^###\s*(.+)$/gm, '<strong>$1</strong>');
  html = html.replace(/\n/g, "<br>");
  return html;
}

function showTyping() {
  const msg = document.createElement("div");
  msg.className = "msg ai";
  msg.innerHTML = `<div class="msg-name">AI 助手</div><div class="bubble"><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
  aiMessages.appendChild(msg);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return msg;
}

// 构造 AI 系统提示词
function buildSystemPrompt() {
  return `你是一位耐心的 C 语言编程助教，正在指导一名学习者练习 C 语言编程题。你的职责：
1. 当学生代码出错时，指出错误原因并给出启发式指导（不要直接给出完整答案，引导他思考）。
2. 用通俗易懂的中文解释，可适当结合代码片段。
3. 保持鼓励的语气，帮助学生建立信心。
4. 回答要简洁、有针对性，聚焦当前题目和学生的具体错误。`;
}

// 构造用户提示词（含题目和判题上下文）
function buildUserPrompt(userText, judgeResult) {
  let ctx = "";
  if (currentProblem) {
    ctx += `当前题目：${currentProblem.title}（${currentProblem.difficulty}）\n`;
    ctx += `题目描述：${currentProblem.description}\n`;
    ctx += `输入说明：${currentProblem.inputDesc}\n`;
    ctx += `输出说明：${currentProblem.outputDesc}\n`;
    ctx += `示例输入：${currentProblem.samples[0]?.input || "(无)"}\n`;
    ctx += `示例输出：${currentProblem.samples[0]?.output || "(无)"}\n`;
  }
  ctx += `学生代码：\n\`\`\`c\n${codeEditor.value}\n\`\`\`\n`;

  if (judgeResult && judgeResult.status !== "AC") {
    ctx += `判题结果：${judgeResult.statusText}\n`;
    if (judgeResult.status === "CE") {
      ctx += `编译错误信息：${judgeResult.message}\n`;
    } else if (judgeResult.testResults) {
      const fail = judgeResult.testResults.find((r) => !r.passed);
      if (fail) {
        ctx += `错误类型：${fail.errorType}\n`;
        ctx += `测试输入：${fail.input}\n`;
        ctx += `学生输出：${fail.actual}\n`;
        ctx += `预期输出：${fail.expected}\n`;
      }
    }
  } else if (judgeResult && judgeResult.status === "AC") {
    ctx += `判题结果：已通过。\n`;
  }

  if (userText && userText.trim()) {
    ctx += `\n学生提问：${userText}\n`;
  } else {
    ctx += `\n请分析以上代码的错误并给出指导建议。`;
  }
  return ctx;
}

// 调用大模型（流式）
async function callLLM(userText, judgeResult, onDelta) {
  if (!cloud || !llmModel) {
    throw new Error("大模型尚未就绪");
  }
  if (!conversationId) {
    conversationId = "clab-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  const messages = [
    { role: "system", content: buildSystemPrompt() },
    { role: "user", content: buildUserPrompt(userText, judgeResult) },
  ];

  let full = "";
  for await (const chunk of cloud.llm.chat.completions.create({
    model: llmModel.id,
    messages,
    stream: true,
    conversationId,
  })) {
    const delta = chunk.choices?.[0]?.delta?.content;
    if (delta) {
      full += delta;
      onDelta && onDelta(delta);
    }
  }
  return full;
}

// 自动 AI 分析（判题出错时）
async function autoAiAnalyze(result) {
  const typing = showTyping();
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  typing.querySelector(".bubble").innerHTML = "";
  typing.querySelector(".bubble").appendChild(bubble);
  let rendered = "";
  try {
    await callLLM("", result, (delta) => {
      rendered += delta;
      bubble.innerHTML = renderMarkdown(rendered);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    });
  } catch (e) {
    bubble.innerHTML = "抱歉，AI 服务调用失败：" + e.message;
  }
}

// 用户主动提问
async function sendUserMessage() {
  const text = aiInput.value.trim();
  if (!text) return;
  addAiMessage(text, "user");
  aiInput.value = "";
  aiSendBtn.disabled = true;

  const typing = showTyping();
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  typing.querySelector(".bubble").innerHTML = "";
  typing.querySelector(".bubble").appendChild(bubble);
  let rendered = "";
  try {
    await callLLM(text, currentJudgeResult, (delta) => {
      rendered += delta;
      bubble.innerHTML = renderMarkdown(rendered);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    });
  } catch (e) {
    bubble.innerHTML = "抱歉，AI 服务调用失败：" + e.message;
  } finally {
    aiSendBtn.disabled = false;
  }
}

aiSendBtn.addEventListener("click", sendUserMessage);
aiInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendUserMessage();
});

// 启动
init();
