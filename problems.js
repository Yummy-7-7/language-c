// C 语言练习题库
// 结构：主题(topic) → 知识点(knowledgePoint) → 题目
// 每个知识点：3 道基础题 + 1 道中档题 + 1 道进阶题
// 每题包含：id, topic, knowledgePoint, title, difficulty, description,
//           inputDesc, outputDesc, samples: [{input, output}],
//           tests: [{input, output}], hint

// 主题定义（按学习顺序）
const topics = [
  {
    name: "基础入门",
    subtitle: "掌握 C 语言的基石",
    icon: "🌱",
    description: "从第一个变量开始，熟悉数据类型与运算规则。",
  },
  {
    name: "流程控制",
    subtitle: "让程序学会做选择",
    icon: "🔀",
    description: "用分支与循环组织程序的逻辑走向。",
  },
  {
    name: "复合类型",
    subtitle: "组织更复杂的数据",
    icon: "🧩",
    description: "用数组、字符串、结构体管理成组的数据。",
  },
  {
    name: "高级特性",
    subtitle: "写出更优雅的代码",
    icon: "🚀",
    description: "函数、指针与递归，解锁 C 语言的精髓。",
  },
];

const problems = [
  {
    id: 1,
    knowledgePoint: "变量与数据类型",
    topic: "基础入门",
    title: "输出整数",
    difficulty: "基础",
    description: "请编写一个程序，声明一个整型变量 a，将其赋值为 2024，然后输出这个变量的值。",
    inputDesc: "本题无输入。",
    outputDesc: "输出一个整数 2024，占一行。",
    samples: [{ input: "", output: "2024" }],
    tests: [{ input: "", output: "2024" }],
    hint: "使用 printf 输出，记得末尾换行 \\n。"
  },
  {
    id: 2,
    knowledgePoint: "变量与数据类型",
    topic: "基础入门",
    title: "交换两个变量",
    difficulty: "基础",
    description: "输入两个整数 a 和 b，交换它们的值后，依次输出交换后的 a 和 b。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "一行两个整数，为交换后的 a 和 b，以空格分隔。",
    samples: [{ input: "3 5", output: "3 5" }],
    tests: [
      { input: "3 5", output: "3 5" },
      { input: "10 20", output: "10 20" },
      { input: "-7 9", output: "-7 9" }
    ],
    hint: "引入临时变量 temp 完成交换。"
  },
  {
    id: 3,
    knowledgePoint: "变量与数据类型",
    topic: "基础入门",
    title: "计算圆的面积",
    difficulty: "基础",
    description: "输入圆的半径 r（整数），计算并输出圆的面积，圆周率取 3.14，结果保留 2 位小数。",
    inputDesc: "一个整数 r，表示半径。",
    outputDesc: "圆的面积，保留 2 位小数。",
    samples: [{ input: "2", output: "12.56" }],
    tests: [
      { input: "2", output: "12.56" },
      { input: "5", output: "78.50" },
      { input: "1", output: "3.14" }
    ],
    hint: "使用 %.2f 控制小数位数，注意面积可能为浮点数。"
  },
  {
    id: 4,
    knowledgePoint: "变量与数据类型",
    topic: "基础入门",
    title: "温度转换",
    difficulty: "中档",
    description: "输入一个华氏温度 F（浮点数），将其转换为摄氏温度 C = (F - 32) × 5 / 9，输出结果保留 2 位小数。",
    inputDesc: "一个浮点数 F，表示华氏温度。",
    outputDesc: "摄氏温度，保留 2 位小数。",
    samples: [{ input: "98.6", output: "37.00" }],
    tests: [
      { input: "98.6", output: "37.00" },
      { input: "32", output: "0.00" },
      { input: "212", output: "100.00" }
    ],
    hint: "注意 5/9 在整数除法中会得到 0，需要使用 5.0/9.0。"
  },
  {
    id: 5,
    knowledgePoint: "变量与数据类型",
    topic: "基础入门",
    title: "整数拆分",
    difficulty: "进阶",
    description: "输入一个 3 位正整数 n，输出其百位、十位、个位数字，以空格分隔。",
    inputDesc: "一个 3 位正整数 n（100 ≤ n ≤ 999）。",
    outputDesc: "三个数字，分别表示百位、十位、个位，以空格分隔。",
    samples: [{ input: "789", output: "7 8 9" }],
    tests: [
      { input: "789", output: "7 8 9" },
      { input: "100", output: "1 0 0" },
      { input: "999", output: "9 9 9" }
    ],
    hint: "使用除法 / 和取余 % 提取每一位数字。"
  },

  {
    id: 6,
    knowledgePoint: "运算符与表达式",
    topic: "基础入门",
    title: "两数之和",
    difficulty: "基础",
    description: "输入两个整数，输出它们的和。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "一个整数，为 a+b 的值。",
    samples: [{ input: "3 4", output: "7" }],
    tests: [
      { input: "3 4", output: "7" },
      { input: "-2 8", output: "6" },
      { input: "100 200", output: "300" }
    ],
    hint: "直接用 + 运算符即可。"
  },
  {
    id: 7,
    knowledgePoint: "运算符与表达式",
    topic: "基础入门",
    title: "求余运算",
    difficulty: "基础",
    description: "输入两个整数 a 和 b（b 不为 0），输出 a 除以 b 的余数。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "一个整数，为 a % b 的值。",
    samples: [{ input: "10 3", output: "1" }],
    tests: [
      { input: "10 3", output: "1" },
      { input: "20 7", output: "6" },
      { input: "9 5", output: "4" }
    ],
    hint: "使用 % 取余运算符。"
  },
  {
    id: 8,
    knowledgePoint: "运算符与表达式",
    topic: "基础入门",
    title: "整数除法",
    difficulty: "基础",
    description: "输入两个整数 a 和 b（b 不为 0），输出 a 除以 b 的商（整数除法）。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "一个整数，为 a / b 的整数商。",
    samples: [{ input: "7 2", output: "3" }],
    tests: [
      { input: "7 2", output: "3" },
      { input: "10 4", output: "2" },
      { input: "9 3", output: "3" }
    ],
    hint: "两个整数相除默认是整数除法，自动向下取整。"
  },
  {
    id: 9,
    knowledgePoint: "运算符与表达式",
    topic: "基础入门",
    title: "自增自减",
    difficulty: "中档",
    description: "输入一个整数 x，先输出 x++ 之后 x 的值（即先使用后自增），再输出 ++x 之后 x 的值（先自增后使用）。每个输出占一行。",
    inputDesc: "一个整数 x。",
    outputDesc: "两行，第一行为 x++ 后的 x 值，第二行为 ++x 后的 x 值。",
    samples: [{ input: "5", output: "6\n7" }],
    tests: [
      { input: "5", output: "6\n7" },
      { input: "10", output: "11\n12" },
      { input: "0", output: "1\n2" }
    ],
    hint: "注意 x++ 和 ++x 的区别，题目要求输出的是自增之后的 x 值。"
  },
  {
    id: 10,
    knowledgePoint: "运算符与表达式",
    topic: "基础入门",
    title: "位运算统计",
    difficulty: "进阶",
    description: "输入一个整数 n，输出其二进制表示中 1 的个数。",
    inputDesc: "一个非负整数 n。",
    outputDesc: "一个整数，为 n 的二进制中 1 的个数。",
    samples: [{ input: "13", output: "3" }],
    tests: [
      { input: "13", output: "3" },
      { input: "0", output: "0" },
      { input: "255", output: "8" }
    ],
    hint: "循环使用 n & 1 判断最低位，再用 n >>= 1 右移。"
  },

  {
    id: 11,
    knowledgePoint: "分支结构",
    topic: "流程控制",
    title: "判断奇偶",
    difficulty: "基础",
    description: "输入一个整数，判断它是奇数还是偶数，奇数输出 odd，偶数输出 even。",
    inputDesc: "一个整数 n。",
    outputDesc: "输出 odd 或 even。",
    samples: [{ input: "7", output: "odd" }],
    tests: [
      { input: "7", output: "odd" },
      { input: "8", output: "even" },
      { input: "-3", output: "odd" }
    ],
    hint: "用 n % 2 判断，注意负数的余数。"
  },
  {
    id: 12,
    knowledgePoint: "分支结构",
    topic: "流程控制",
    title: "比较大小",
    difficulty: "基础",
    description: "输入两个整数 a 和 b，输出其中较大的那个。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "较大的那个整数。",
    samples: [{ input: "3 9", output: "9" }],
    tests: [
      { input: "3 9", output: "9" },
      { input: "-5 -2", output: "-2" },
      { input: "7 7", output: "7" }
    ],
    hint: "使用 if-else 比较大小。"
  },
  {
    id: 13,
    knowledgePoint: "分支结构",
    topic: "流程控制",
    title: "成绩等级",
    difficulty: "基础",
    description: "输入一个成绩 score（0-100），根据成绩输出等级：90-100 为 A，80-89 为 B，70-79 为 C，60-69 为 D，60 以下为 E。",
    inputDesc: "一个整数 score，范围 0-100。",
    outputDesc: "一个字符，表示等级。",
    samples: [{ input: "85", output: "B" }],
    tests: [
      { input: "85", output: "B" },
      { input: "95", output: "A" },
      { input: "55", output: "E" },
      { input: "73", output: "C" }
    ],
    hint: "用 if-else if 链判断分数区间。"
  },
  {
    id: 14,
    knowledgePoint: "分支结构",
    topic: "流程控制",
    title: "闰年判断",
    difficulty: "中档",
    description: "输入一个年份，判断是否为闰年。闰年规则：能被 4 整除但不能被 100 整除，或者能被 400 整除。闰年输出 YES，否则输出 NO。",
    inputDesc: "一个整数 year。",
    outputDesc: "输出 YES 或 NO。",
    samples: [{ input: "2000", output: "YES" }],
    tests: [
      { input: "2000", output: "YES" },
      { input: "1900", output: "NO" },
      { input: "2024", output: "YES" },
      { input: "2023", output: "NO" }
    ],
    hint: "注意能被 400 整除的特殊情况。"
  },
  {
    id: 15,
    knowledgePoint: "分支结构",
    topic: "流程控制",
    title: "计算器",
    difficulty: "进阶",
    description: "输入一个表达式，格式为 a op b，其中 op 为 +、-、*、/ 中的一种，a 和 b 为整数。计算并输出结果。若是除法，结果保留 2 位小数；若除数为 0，输出 error。",
    inputDesc: "一行，格式为 a op b，op 为 +、-、*、/ 之一。",
    outputDesc: "计算结果（除法保留 2 位小数）或 error。",
    samples: [{ input: "6 / 4", output: "1.50" }],
    tests: [
      { input: "6 / 4", output: "1.50" },
      { input: "3 + 5", output: "8" },
      { input: "5 / 0", output: "error" }
    ],
    hint: "用 switch 或 if 判断运算符，除法注意除数为 0 的情况。"
  },

  {
    id: 16,
    knowledgePoint: "循环结构",
    topic: "流程控制",
    title: "打印 1 到 n",
    difficulty: "基础",
    description: "输入一个正整数 n，输出 1 到 n 的所有整数，以空格分隔。",
    inputDesc: "一个正整数 n。",
    outputDesc: "从 1 到 n 的整数，以空格分隔。",
    samples: [{ input: "5", output: "1 2 3 4 5" }],
    tests: [
      { input: "5", output: "1 2 3 4 5" },
      { input: "3", output: "1 2 3" },
      { input: "10", output: "1 2 3 4 5 6 7 8 9 10" }
    ],
    hint: "用 for 循环，注意空格分隔。"
  },
  {
    id: 17,
    knowledgePoint: "循环结构",
    topic: "流程控制",
    title: "求 1 到 n 的和",
    difficulty: "基础",
    description: "输入一个正整数 n，输出 1+2+...+n 的和。",
    inputDesc: "一个正整数 n。",
    outputDesc: "从 1 到 n 的和。",
    samples: [{ input: "100", output: "5050" }],
    tests: [
      { input: "100", output: "5050" },
      { input: "10", output: "55" },
      { input: "1", output: "1" }
    ],
    hint: "用循环累加，或直接用公式 n*(n+1)/2。"
  },
  {
    id: 18,
    knowledgePoint: "循环结构",
    topic: "流程控制",
    title: "九九乘法表",
    difficulty: "基础",
    description: "输出九九乘法表的第 n 行，即 n×1 到 n×9 的结果，格式为 n*i=结果，以空格分隔。",
    inputDesc: "一个整数 n，范围 1-9。",
    outputDesc: "第 n 行的乘法表，以空格分隔。",
    samples: [{ input: "3", output: "3*1=3 3*2=6 3*3=9 3*4=12 3*5=15 3*6=18 3*7=21 3*8=24 3*9=27" }],
    tests: [
      { input: "3", output: "3*1=3 3*2=6 3*3=9 3*4=12 3*5=15 3*6=18 3*7=21 3*8=24 3*9=27" },
      { input: "9", output: "9*1=9 9*2=18 9*3=27 9*4=36 9*5=45 9*6=54 9*7=63 9*8=72 9*9=81" }
    ],
    hint: "用 for 循环，格式为 %d*%d=%d。"
  },
  {
    id: 19,
    knowledgePoint: "循环结构",
    topic: "流程控制",
    title: "水仙花数",
    difficulty: "中档",
    description: "输出所有三位水仙花数（各位数字立方和等于该数本身），以空格分隔。",
    inputDesc: "本题无输入。",
    outputDesc: "所有三位水仙花数，以空格分隔。",
    samples: [{ input: "", output: "153 370 371 407" }],
    tests: [{ input: "", output: "153 370 371 407" }],
    hint: "遍历 100-999，提取各位数字判断。"
  },
  {
    id: 20,
    knowledgePoint: "循环结构",
    topic: "流程控制",
    title: "打印菱形",
    difficulty: "进阶",
    description: "输入一个奇数 n，打印一个由星号组成的菱形，菱形的总行数为 n，中间一行的星号数为 n。",
    inputDesc: "一个奇数 n。",
    outputDesc: "n 行菱形图案。",
    samples: [{ input: "5", output: "  *\n ***\n*****\n ***\n  *" }],
    tests: [
      { input: "5", output: "  *\n ***\n*****\n ***\n  *" },
      { input: "3", output: " *\n***\n *" }
    ],
    hint: "上半部分和下半部分分开处理，用空格和星号的数量规律。"
  },

  {
    id: 21,
    knowledgePoint: "数组",
    topic: "复合类型",
    title: "数组求和",
    difficulty: "基础",
    description: "输入 n 和 n 个整数，输出这 n 个整数的和。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "这 n 个整数的和。",
    samples: [{ input: "5\n1 2 3 4 5", output: "15" }],
    tests: [
      { input: "5\n1 2 3 4 5", output: "15" },
      { input: "3\n10 20 30", output: "60" }
    ],
    hint: "用数组存储后循环累加。"
  },
  {
    id: 22,
    knowledgePoint: "数组",
    topic: "复合类型",
    title: "数组最大值",
    difficulty: "基础",
    description: "输入 n 和 n 个整数，输出其中最大的数。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "最大的数。",
    samples: [{ input: "5\n3 9 2 7 1", output: "9" }],
    tests: [
      { input: "5\n3 9 2 7 1", output: "9" },
      { input: "4\n-1 -5 -3 -2", output: "-1" }
    ],
    hint: "先假设第一个元素最大，再遍历比较。"
  },
  {
    id: 23,
    knowledgePoint: "数组",
    topic: "复合类型",
    title: "数组逆序输出",
    difficulty: "基础",
    description: "输入 n 和 n 个整数，逆序输出这 n 个整数，以空格分隔。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "逆序排列的 n 个整数，以空格分隔。",
    samples: [{ input: "5\n1 2 3 4 5", output: "5 4 3 2 1" }],
    tests: [
      { input: "5\n1 2 3 4 5", output: "5 4 3 2 1" },
      { input: "3\n7 8 9", output: "9 8 7" }
    ],
    hint: "从数组末尾向前遍历输出。"
  },
  {
    id: 24,
    knowledgePoint: "数组",
    topic: "复合类型",
    title: "冒泡排序",
    difficulty: "中档",
    description: "输入 n 和 n 个整数，用冒泡排序将这 n 个数从小到大排序后输出，以空格分隔。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "排序后的 n 个整数，以空格分隔。",
    samples: [{ input: "5\n3 1 4 1 5", output: "1 1 3 4 5" }],
    tests: [
      { input: "5\n3 1 4 1 5", output: "1 1 3 4 5" },
      { input: "4\n9 3 6 2", output: "2 3 6 9" }
    ],
    hint: "双重循环，相邻元素比较交换。"
  },
  {
    id: 25,
    knowledgePoint: "数组",
    topic: "复合类型",
    title: "矩阵转置",
    difficulty: "进阶",
    description: "输入一个 n×n 的方阵，输出它的转置矩阵。",
    inputDesc: "第一行一个整数 n，接下来 n 行，每行 n 个整数。",
    outputDesc: "转置后的方阵，每行 n 个整数，以空格分隔。",
    samples: [{ input: "2\n1 2\n3 4", output: "1 3\n2 4" }],
    tests: [
      { input: "2\n1 2\n3 4", output: "1 3\n2 4" },
      { input: "3\n1 2 3\n4 5 6\n7 8 9", output: "1 4 7\n2 5 8\n3 6 9" }
    ],
    hint: "转置即第 i 行第 j 列变为第 j 行第 i 列。"
  },

  {
    id: 26,
    knowledgePoint: "函数",
    topic: "高级特性",
    title: "求最大值函数",
    difficulty: "基础",
    description: "编写一个函数 max(a, b) 返回两个整数中较大的一个，在主函数中读入两个整数并输出 max(a, b) 的结果。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "较大的整数。",
    samples: [{ input: "3 7", output: "7" }],
    tests: [
      { input: "3 7", output: "7" },
      { input: "10 2", output: "10" }
    ],
    hint: "函数返回类型为 int，用三目运算符或 if 实现。"
  },
  {
    id: 27,
    knowledgePoint: "函数",
    topic: "高级特性",
    title: "判断素数函数",
    difficulty: "基础",
    description: "编写一个函数 isPrime(n) 判断 n 是否为素数（质数），是返回 1，否则返回 0。主函数读入一个整数并输出结果（1 表示是素数，0 表示不是）。",
    inputDesc: "一个整数 n（n ≥ 2）。",
    outputDesc: "1 或 0。",
    samples: [{ input: "7", output: "1" }],
    tests: [
      { input: "7", output: "1" },
      { input: "10", output: "0" },
      { input: "2", output: "1" }
    ],
    hint: "只需判断到 sqrt(n) 即可。"
  },
  {
    id: 28,
    knowledgePoint: "函数",
    topic: "高级特性",
    title: "阶乘函数",
    difficulty: "基础",
    description: "编写一个函数 fact(n) 返回 n 的阶乘，主函数读入一个整数 n 并输出 fact(n) 的结果。",
    inputDesc: "一个整数 n（0 ≤ n ≤ 12）。",
    outputDesc: "n 的阶乘。",
    samples: [{ input: "5", output: "120" }],
    tests: [
      { input: "5", output: "120" },
      { input: "0", output: "1" },
      { input: "3", output: "6" }
    ],
    hint: "可用循环或递归实现，注意 0! = 1。"
  },
  {
    id: 29,
    knowledgePoint: "函数",
    topic: "高级特性",
    title: "递归求斐波那契",
    difficulty: "中档",
    description: "编写递归函数 fib(n) 返回第 n 项斐波那契数（第 1、2 项均为 1），主函数读入 n 并输出结果。",
    inputDesc: "一个整数 n（1 ≤ n ≤ 30）。",
    outputDesc: "第 n 项斐波那契数。",
    samples: [{ input: "10", output: "55" }],
    tests: [
      { input: "10", output: "55" },
      { input: "1", output: "1" },
      { input: "7", output: "13" }
    ],
    hint: "递归：fib(n) = fib(n-1) + fib(n-2)，注意 n ≤ 2 时返回 1。"
  },
  {
    id: 30,
    knowledgePoint: "函数",
    topic: "高级特性",
    title: "汉诺塔步数",
    difficulty: "进阶",
    description: "汉诺塔问题：有 n 个圆盘，求将全部圆盘从 A 柱移动到 C 柱所需的最少步数。请编写递归函数求解。",
    inputDesc: "一个整数 n（1 ≤ n ≤ 30）。",
    outputDesc: "最少移动步数。",
    samples: [{ input: "3", output: "7" }],
    tests: [
      { input: "3", output: "7" },
      { input: "4", output: "15" },
      { input: "1", output: "1" }
    ],
    hint: "递归关系：H(n) = 2*H(n-1) + 1，或直接返回 2^n - 1。"
  },

  {
    id: 31,
    knowledgePoint: "指针",
    topic: "高级特性",
    title: "指针交换",
    difficulty: "基础",
    description: "编写一个函数 swap(int *a, int *b)，通过指针交换两个整数的值。主函数读入两个整数，调用 swap 后输出交换后的结果。",
    inputDesc: "一行两个整数 a 和 b，以空格分隔。",
    outputDesc: "交换后的两个整数，以空格分隔。",
    samples: [{ input: "3 5", output: "5 3" }],
    tests: [
      { input: "3 5", output: "5 3" },
      { input: "10 20", output: "20 10" }
    ],
    hint: "函数参数用指针，用临时变量交换。"
  },
  {
    id: 32,
    knowledgePoint: "指针",
    topic: "高级特性",
    title: "指针访问数组",
    difficulty: "基础",
    description: "输入 n 和 n 个整数，使用指针（而非下标）遍历数组并输出所有元素，以空格分隔。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "数组的所有元素，以空格分隔。",
    samples: [{ input: "5\n1 2 3 4 5", output: "1 2 3 4 5" }],
    tests: [
      { input: "5\n1 2 3 4 5", output: "1 2 3 4 5" },
      { input: "3\n7 8 9", output: "7 8 9" }
    ],
    hint: "用 *(p + i) 或 p++ 访问数组元素。"
  },
  {
    id: 33,
    knowledgePoint: "指针",
    topic: "高级特性",
    title: "字符串长度",
    difficulty: "基础",
    description: "使用指针计算一个字符串的长度（不含结尾的 \\0），并输出该长度。不使用 strlen 函数。",
    inputDesc: "一个字符串（不含空格）。",
    outputDesc: "字符串的长度。",
    samples: [{ input: "hello", output: "5" }],
    tests: [
      { input: "hello", output: "5" },
      { input: "C", output: "1" }
    ],
    hint: "用指针遍历直到遇到 \\0。"
  },
  {
    id: 34,
    knowledgePoint: "指针",
    topic: "高级特性",
    title: "指针数组排序",
    difficulty: "中档",
    description: "输入 n 和 n 个整数，使用指针数组（或指向数组的指针）对这 n 个数从小到大排序后输出，以空格分隔。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "排序后的 n 个整数，以空格分隔。",
    samples: [{ input: "5\n5 3 8 1 9", output: "1 3 5 8 9" }],
    tests: [
      { input: "5\n5 3 8 1 9", output: "1 3 5 8 9" },
      { input: "4\n4 1 3 2", output: "1 2 3 4" }
    ],
    hint: "可使用冒泡排序，通过指针访问元素。"
  },
  {
    id: 35,
    knowledgePoint: "指针",
    topic: "高级特性",
    title: "动态数组反转",
    difficulty: "进阶",
    description: "输入一个整数 n，使用 malloc 动态分配一个长度为 n 的整型数组，读入 n 个整数，逆序输出后释放内存。",
    inputDesc: "第一行一个整数 n，第二行 n 个整数，以空格分隔。",
    outputDesc: "逆序排列的 n 个整数，以空格分隔。",
    samples: [{ input: "5\n1 2 3 4 5", output: "5 4 3 2 1" }],
    tests: [
      { input: "5\n1 2 3 4 5", output: "5 4 3 2 1" },
      { input: "3\n9 8 7", output: "7 8 9" }
    ],
    hint: "用 malloc 分配内存，记得包含 stdlib.h，最后 free。"
  },

  {
    id: 36,
    knowledgePoint: "字符串",
    topic: "复合类型",
    title: "字符串比较",
    difficulty: "基础",
    description: "输入两个字符串，判断它们是否相等，相等输出 equal，否则输出 not equal。",
    inputDesc: "一行两个字符串，以空格分隔（均不含空格）。",
    outputDesc: "equal 或 not equal。",
    samples: [{ input: "abc abc", output: "equal" }],
    tests: [
      { input: "abc abc", output: "equal" },
      { input: "abc abd", output: "not equal" }
    ],
    hint: "使用 strcmp 函数，返回 0 表示相等。"
  },
  {
    id: 37,
    knowledgePoint: "字符串",
    topic: "复合类型",
    title: "字符串拼接",
    difficulty: "基础",
    description: "输入两个字符串 s1 和 s2，输出 s1 与 s2 拼接后的结果。",
    inputDesc: "一行两个字符串，以空格分隔（均不含空格）。",
    outputDesc: "拼接后的字符串。",
    samples: [{ input: "hello world", output: "helloworld" }],
    tests: [
      { input: "hello world", output: "helloworld" },
      { input: "a b", output: "ab" }
    ],
    hint: "使用 strcat 函数，注意目标数组空间足够。"
  },
  {
    id: 38,
    knowledgePoint: "字符串",
    topic: "复合类型",
    title: "字符统计",
    difficulty: "基础",
    description: "输入一个字符串，统计其中大写字母、小写字母和数字的个数，以空格分隔输出。",
    inputDesc: "一个字符串（不含空格）。",
    outputDesc: "三个整数：大写字母数、小写字母数、数字个数，以空格分隔。",
    samples: [{ input: "Abc123", output: "1 2 3" }],
    tests: [
      { input: "Abc123", output: "1 2 3" },
      { input: "Hello2024", output: "1 4 4" }
    ],
    hint: "用 ASCII 范围判断，或用 ctype.h 的 isupper/islower/isdigit。"
  },
  {
    id: 39,
    knowledgePoint: "字符串",
    topic: "复合类型",
    title: "字符串反转",
    difficulty: "中档",
    description: "输入一个字符串，将其反转后输出。",
    inputDesc: "一个字符串（不含空格）。",
    outputDesc: "反转后的字符串。",
    samples: [{ input: "hello", output: "olleh" }],
    tests: [
      { input: "hello", output: "olleh" },
      { input: "abcd", output: "dcba" }
    ],
    hint: "交换首尾字符，向中间靠拢。"
  },
  {
    id: 40,
    knowledgePoint: "字符串",
    topic: "复合类型",
    title: "回文判断",
    difficulty: "进阶",
    description: "输入一个字符串，判断它是否是回文（正读反读相同），是输出 YES，否则输出 NO。",
    inputDesc: "一个字符串（不含空格）。",
    outputDesc: "YES 或 NO。",
    samples: [{ input: "level", output: "YES" }],
    tests: [
      { input: "level", output: "YES" },
      { input: "hello", output: "NO" },
      { input: "abccba", output: "YES" }
    ],
    hint: "用双指针从两端向中间比较。"
  },

  {
    id: 41,
    knowledgePoint: "结构体",
    topic: "复合类型",
    title: "学生信息",
    difficulty: "基础",
    description: "定义一个结构体 Student，包含姓名（字符串）和年龄（整数）。读入一个学生的姓名和年龄，输出其信息。",
    inputDesc: "一行，一个姓名（不含空格）和一个整数年龄，以空格分隔。",
    outputDesc: "格式为：姓名 年龄。",
    samples: [{ input: "Tom 18", output: "Tom 18" }],
    tests: [
      { input: "Tom 18", output: "Tom 18" },
      { input: "Jerry 20", output: "Jerry 20" }
    ],
    hint: "定义 struct Student，用点运算符访问成员。"
  },
  {
    id: 42,
    knowledgePoint: "结构体",
    topic: "复合类型",
    title: "矩形面积",
    difficulty: "基础",
    description: "定义一个结构体 Rect，包含长和宽两个整数。读入长和宽，计算并输出矩形面积。",
    inputDesc: "一行两个整数，表示长和宽。",
    outputDesc: "矩形面积。",
    samples: [{ input: "4 5", output: "20" }],
    tests: [
      { input: "4 5", output: "20" },
      { input: "3 7", output: "21" }
    ],
    hint: "面积 = 长 × 宽。"
  },
  {
    id: 43,
    knowledgePoint: "结构体",
    topic: "复合类型",
    title: "两点距离",
    difficulty: "基础",
    description: "定义一个结构体 Point，包含 x 和 y 坐标（浮点数）。读入两个点的坐标，计算并输出两点间距离，保留 2 位小数。",
    inputDesc: "一行四个浮点数 x1 y1 x2 y2，以空格分隔。",
    outputDesc: "两点距离，保留 2 位小数。",
    samples: [{ input: "0 0 3 4", output: "5.00" }],
    tests: [
      { input: "0 0 3 4", output: "5.00" },
      { input: "1 1 4 5", output: "5.00" }
    ],
    hint: "距离 = sqrt((x1-x2)^2 + (y1-y2)^2)，记得包含 math.h。"
  },
  {
    id: 44,
    knowledgePoint: "结构体",
    topic: "复合类型",
    title: "结构体数组求平均",
    difficulty: "中档",
    description: "输入 n 个学生的成绩（每个学生只有一门成绩，为整数），求平均成绩，保留 2 位小数。要求使用结构体数组存储。",
    inputDesc: "第一行一个整数 n，接下来 n 行，每行一个整数成绩。",
    outputDesc: "平均成绩，保留 2 位小数。",
    samples: [{ input: "3\n80\n90\n100", output: "90.00" }],
    tests: [
      { input: "3\n80\n90\n100", output: "90.00" },
      { input: "2\n60\n80", output: "70.00" }
    ],
    hint: "定义结构体数组，累加后除以 n。"
  },
  {
    id: 45,
    knowledgePoint: "结构体",
    topic: "复合类型",
    title: "学生成绩排序",
    difficulty: "进阶",
    description: "输入 n 个学生的姓名和成绩，按成绩从高到低排序，输出排序后的姓名和成绩（姓名与成绩以空格分隔，每个学生占一行）。",
    inputDesc: "第一行一个整数 n，接下来 n 行，每行一个姓名（不含空格）和一个整数成绩。",
    outputDesc: "排序后的 n 行，每行姓名 成绩。",
    samples: [{ input: "3\nTom 80\nJerry 95\nBob 70", output: "Jerry 95\nTom 80\nBob 70" }],
    tests: [
      { input: "3\nTom 80\nJerry 95\nBob 70", output: "Jerry 95\nTom 80\nBob 70" },
      { input: "2\nAmy 88\nLee 92", output: "Lee 92\nAmy 88" }
    ],
    hint: "定义结构体数组，按成绩降序排序（可用冒泡）。"
  },

  {
    id: 46,
    knowledgePoint: "递归",
    topic: "高级特性",
    title: "递归求和",
    difficulty: "基础",
    description: "编写递归函数 sum(n) 返回 1+2+...+n 的和，主函数读入 n 并输出结果。",
    inputDesc: "一个正整数 n。",
    outputDesc: "从 1 到 n 的和。",
    samples: [{ input: "5", output: "15" }],
    tests: [
      { input: "5", output: "15" },
      { input: "10", output: "55" }
    ],
    hint: "递归：sum(n) = n + sum(n-1)，sum(1) = 1。"
  },
  {
    id: 47,
    knowledgePoint: "递归",
    topic: "高级特性",
    title: "递归打印",
    difficulty: "基础",
    description: "编写递归函数，输入一个正整数 n，逆序打印 n 到 1。",
    inputDesc: "一个正整数 n。",
    outputDesc: "n 到 1 的整数，以空格分隔。",
    samples: [{ input: "5", output: "5 4 3 2 1" }],
    tests: [
      { input: "5", output: "5 4 3 2 1" },
      { input: "3", output: "3 2 1" }
    ],
    hint: "先打印当前值，再递归调用 n-1。"
  },
  {
    id: 48,
    knowledgePoint: "递归",
    topic: "高级特性",
    title: "最大公约数",
    difficulty: "基础",
    description: "编写递归函数 gcd(a, b) 求两个整数的最大公约数，主函数读入两个整数并输出结果。",
    inputDesc: "一行两个正整数 a 和 b。",
    outputDesc: "a 和 b 的最大公约数。",
    samples: [{ input: "12 18", output: "6" }],
    tests: [
      { input: "12 18", output: "6" },
      { input: "15 25", output: "5" }
    ],
    hint: "欧几里得算法：gcd(a,b) = gcd(b, a%b)，b 为 0 时返回 a。"
  },
  {
    id: 49,
    knowledgePoint: "递归",
    topic: "高级特性",
    title: "反转输出数字",
    difficulty: "中档",
    description: "编写递归函数，输入一个非负整数 n，将其各位数字反转后输出（不含前导零）。",
    inputDesc: "一个非负整数 n。",
    outputDesc: "反转后的整数。",
    samples: [{ input: "1234", output: "4321" }],
    tests: [
      { input: "1234", output: "4321" },
      { input: "100", output: "1" }
    ],
    hint: "递归处理：先输出末位，再递归处理高位，注意前导零。"
  },
  {
    id: 50,
    knowledgePoint: "递归",
    topic: "高级特性",
    title: "全排列计数",
    difficulty: "进阶",
    description: "输入一个正整数 n，输出 1 到 n 的全排列个数（即 n!），要求使用递归函数计算阶乘。",
    inputDesc: "一个整数 n（1 ≤ n ≤ 12）。",
    outputDesc: "n 的全排列个数。",
    samples: [{ input: "4", output: "24" }],
    tests: [
      { input: "4", output: "24" },
      { input: "5", output: "120" }
    ],
    hint: "全排列个数就是 n!，用递归求阶乘。"
  }
];

module.exports = { topics, problems };
