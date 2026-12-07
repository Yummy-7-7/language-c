// C 语言判题服务
// 提供编译、运行、比对功能，区分 编译错误 / 答案错误 / 格式错误
const { execFile, execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

// 创建临时目录
function makeTempDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clab-"));
  return dir;
}

// 清理临时目录
function cleanup(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch (e) {
    // ignore
  }
}

// 去除行尾空白（保留换行结构），用于"忽略行尾空格"的比对
function trimTrailingSpaces(str) {
  return str
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.replace(/[ \t]+$/g, ""))
    .join("\n");
}

// 去掉结尾的换行符（宽容处理"末尾是否换行"的差异）
function trimTrailingNewline(str) {
  return str.replace(/\r\n/g, "\n").replace(/\n+$/, "");
}

// 归一化输出：统一空白
function normalizeWhitespace(str) {
  return str.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").replace(/\n+/g, "\n").trim();
}

/**
 * 判题主函数
 * @param {string} code C 源代码
 * @param {Array} tests 测试用例 [{input, output}]
 * @returns {Promise<object>} 结果对象
 */
async function judge(code, tests) {
  const dir = makeTempDir();
  const srcPath = path.join(dir, "main.c");
  const exePath = path.join(dir, "main.out");
  const timeoutMs = 3000;

  try {
    fs.writeFileSync(srcPath, code, "utf8");

    // 1. 编译
    let compileResult;
    try {
      compileResult = execFileSync("gcc", [
        "-O2", "-std=c11", "-Wall",
        "-o", exePath, srcPath,
      ], { timeout: 10000, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    } catch (e) {
      // 编译失败
      const stderr = (e.stderr || "").toString();
      const stdout = (e.stdout || "").toString();
      const errMsg = stderr || stdout;
      return {
        status: "CE",
        statusText: "编译错误",
        message: errMsg || "编译失败",
        testResults: [],
      };
    }

    // 2. 运行每个测试用例
    const testResults = [];
    for (let i = 0; i < tests.length; i++) {
      const t = tests[i];
      let runResult;
      try {
        runResult = execFileSync(exePath, {
          input: t.input,
          timeout: timeoutMs,
          encoding: "utf8",
          maxBuffer: 1024 * 1024,
        });
      } catch (e) {
        // 运行时错误（崩溃、超时等）
        let reason = "运行时错误";
        if (e.signal === "SIGTERM" || e.killed) {
          reason = "运行超时";
        } else if (e.code !== null) {
          reason = "运行时错误（非零退出码 " + e.code + "）";
        }
        testResults.push({
          index: i,
          passed: false,
          errorType: "运行时错误",
          reason,
          input: t.input,
          expected: t.output,
          actual: (e.stdout || "").toString(),
        });
        continue;
      }

      const actual = runResult.toString();
      const expected = t.output;

      // 1. 精确比对（完全一致，含换行）
      const exactActual = actual.replace(/\r\n/g, "\n");
      const exactExpected = expected.replace(/\r\n/g, "\n");
      if (exactActual === exactExpected) {
        testResults.push({
          index: i,
          passed: true,
          input: t.input,
          expected: t.output,
          actual,
        });
        continue;
      }

      // 2. 忽略行尾空格比对（换行结构仍需一致）
      if (trimTrailingSpaces(actual) === trimTrailingSpaces(expected)) {
        testResults.push({
          index: i,
          passed: true,
          input: t.input,
          expected: t.output,
          actual,
        });
        continue;
      }

      // 3. 忽略"末尾是否换行"的差异（允许末尾多/少一个换行）
      if (trimTrailingNewline(trimTrailingSpaces(actual)) === trimTrailingNewline(trimTrailingSpaces(expected))) {
        testResults.push({
          index: i,
          passed: true,
          input: t.input,
          expected: t.output,
          actual,
        });
        continue;
      }

      // 4. 内容一致但格式（空格/换行）不符 → 格式错误
      if (normalizeWhitespace(actual) === normalizeWhitespace(expected)) {
        testResults.push({
          index: i,
          passed: false,
          errorType: "格式错误",
          reason: "输出内容正确，但格式（空格/换行）与要求不符",
          input: t.input,
          expected: t.output,
          actual,
        });
        continue;
      }

      // 5. 答案错误
      testResults.push({
        index: i,
        passed: false,
        errorType: "答案错误",
        reason: "输出内容与预期不符",
        input: t.input,
        expected: t.output,
        actual,
      });
    }

    const allPassed = testResults.every((r) => r.passed);
    if (allPassed) {
      return {
        status: "AC",
        statusText: "通过",
        message: "恭喜！所有测试用例均通过。",
        testResults,
      };
    }

    // 找到第一个错误类型作为主要错误
    const firstFail = testResults.find((r) => !r.passed);
    const errorType = firstFail ? firstFail.errorType : "答案错误";
    const statusMap = {
      "格式错误": "PE",
      "答案错误": "WA",
      "运行时错误": "RE",
    };
    return {
      status: statusMap[errorType] || "WA",
      statusText: errorType,
      message: "未通过，错误类型：" + errorType,
      testResults,
    };
  } finally {
    cleanup(dir);
  }
}

module.exports = { judge };
