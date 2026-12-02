/**
 * AI 网页公式复制乱码清洗与纯文本 Unicode 转换工具 —— 自动化测试套件
 * 运行方式：node cleaner.test.js
 */
'use strict';

const assert = require('node:assert/strict');
const {
  cleanMathText,
  cleanMathRich,
  convertLatexFormula,
  cleanToMarkdownWithLatex,
  extractFormulasFromMarkdown
} = require('./cleaner.js');
const {
  renderMarkdownWithMathToHtml,
  CARD_THEMES,
  THEME_CATEGORIES,
  splitMarkdownIntoSlides,
  renderThemeChromeHtml,
  renderCardFooterHtml,
  formatLatexWithDelimiter,
  latexToWordMathML
} = require('./card-renderer.js');
const katex = require('./vendor/katex/katex.min.js');
const { marked } = require('./vendor/marked.umd.js');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Expected: ${JSON.stringify(err.expected)}`);
    console.error(`     Actual  : ${JSON.stringify(err.actual)}`);
    if (err.message && err.expected === undefined) {
      console.error(`     Error   : ${err.message}`);
    }
    failed++;
  }
}

console.log('\n============================================================');
console.log(' AI 网页公式乱码清洗与 Unicode 转换引擎 —— 自动化验收测试');
console.log('============================================================\n');

// ----------------------------------------------------------------------------
// 1. 真实测试基准样例（严格按用户提供的字符与换行结构构造）
// ----------------------------------------------------------------------------
const BENCHMARK_INPUT = [
  'C1： 标题由 "Unmeasured gene imputation" 改为 "Held-out gene localization"；括注 "(held-out gene)" 改为 "(expression kept)"，明确主设定只遮住空间信息，表达量仍然输入。',
  'C3： 标题由 "State relocalization" 改为 "Within-gene state shift"。',
  '示意图由 Δz 双箭头改为投影：两种状态的 z_base 点云之间画一条状态轴 ',
  '𝑢',
  'u，把只用上下文预测的 ',
  '𝑧',
  '^',
  'z',
  '^',
  '  投到轴上得到 ',
  '𝑠',
  's。',
  '底部公式由 ',
  'Δ',
  '𝑧',
  '=',
  '𝑧',
  'ctx',
  '−',
  '𝑧',
  'base',
  'Δz=z ',
  'ctx',
  '',
  ' −z ',
  'base',
  '',
  '  改为 ',
  '𝑠',
  '=',
  '𝑧',
  '^',
  '⊤',
  '𝑢',
  ',',
  ' ',
  '𝑢',
  '∝',
  '𝜇',
  '𝐵',
  '−',
  '𝜇',
  '𝐴',
  's= ',
  'z',
  '^',
  '  ',
  '⊤',
  ' u, u∝μ ',
  'B',
  '',
  ' −μ ',
  'A',
  '',
  ' 。'
].join('\n');

const BENCHMARK_EXPECTED = [
  'C1： 标题由 "Unmeasured gene imputation" 改为 "Held-out gene localization"；括注 "(held-out gene)" 改为 "(expression kept)"，明确主设定只遮住空间信息，表达量仍然输入。',
  'C3： 标题由 "State relocalization" 改为 "Within-gene state shift"。',
  '示意图由 Δz 双箭头改为投影：两种状态的 z_base 点云之间画一条状态轴 u，把只用上下文预测的 ẑ 投到轴上得到 s。',
  '底部公式由 Δz = z_ctx − z_base 改为 s = ẑ⊤u, u ∝ μ_B − μ_A。'
].join('\n');

test('1. 真实基准样例：完整精确还原（消除重影、缝合碎换行、保留真分段、合成 ẑ、识别下标与转置）', () => {
  const actual = cleanMathText(BENCHMARK_INPUT);
  assert.equal(actual, BENCHMARK_EXPECTED);
});

test('2. 真实基准样例（高压脏字符版）：混入 U+200B 零宽空格、U+2062 隐形乘号、U+00A0 不换行空格与 CRLF', () => {
  const dirtyInput = BENCHMARK_INPUT
    .replace(/\n\n/g, '\n\u200B\n') // KaTeX .vlist-s 真实零宽空格行
    .replace('Δz=z ', 'Δ\u200Bz=z\u00A0')
    .replace('u∝μ ', 'u\u2062∝\u200Bμ\u00A0')
    .replace(/\n/g, '\r\n');
  const actual = cleanMathText(dirtyInput);
  assert.equal(actual, BENCHMARK_EXPECTED);
});

// ----------------------------------------------------------------------------
// 2. 双层重影泛化结构测试（上下标并存、分式、巨型算符、根式、SVG 顶标、分段大括号）
// ----------------------------------------------------------------------------

test('3. 上下标同时存在（KaTeX supsub 双层：x_i^2 + y_j^3）', () => {
  const input = [
    '能量项定义为 ',
    '𝑥',
    '𝑖',
    '2',
    '+',
    '𝑦',
    '𝑗',
    '3',
    'x ',
    'i',
    '2',
    '',
    ' +y ',
    'j',
    '3',
    '',
    ' ，满足非负性。'
  ].join('\n');
  assert.equal(cleanMathText(input), '能量项定义为 x_i² + y_j³，满足非负性。');
});

test('4. 下标防割裂一致性：独立纯数字下标转 x₁, x₂；与字母下标同处一式时统一用 _1 防割裂', () => {
  const pureDigits = '设 $x_1 + x_2 = 1$，而对比项为 $z_1 - z_{\\text{base}}$。';
  assert.equal(cleanMathText(pureDigits), '设 x₁ + x₂ = 1，而对比项为 z_1 − z_base。');
  assert.equal(
    cleanMathText(pureDigits, { subscriptMode: 'underscore' }),
    '设 x_1 + x_2 = 1，而对比项为 z_1 − z_base。'
  );
});

test('5. 分式双层复制（正序 .frac-line 空行结构）：\\frac{a+b}{c}', () => {
  const input = [
    '比值为 ',
    '𝑎',
    '+',
    '𝑏',
    '𝑐',
    'a+b',
    '',
    'c',
    '',
    ' 。'
  ].join('\n');
  assert.equal(cleanMathText(input), '比值为 (a + b)/c。');
});

test('6. 分式双层复制（视觉层分子分母反序 [denom, numer]）：严格按 MathML 层保持分子在前', () => {
  const input = [
    '归一化权重 ',
    '𝑤',
    '=',
    '𝛼',
    '𝛼',
    '+',
    '𝛽',
    'w= ',
    'α+β',
    'α',
    '',
    ' 。'
  ].join('\n');
  assert.equal(cleanMathText(input), '归一化权重 w = α/(α + β)。');
});

test('7. 块级巨型算符上下限（HTML 视觉层 [sub, ∑, sup] 顺序反转）：\\sum_{i=1}^n x_i', () => {
  const input = [
    '样本均值可写为 ',
    '∑',
    '𝑖',
    '=',
    '1',
    '𝑛',
    '𝑥',
    '𝑖',
    'i=1',
    '∑',
    'n',
    ' x ',
    'i',
    '',
    ' 。'
  ].join('\n');
  assert.equal(cleanMathText(input), '样本均值可写为 ∑_(i=1)ⁿ x_i。');
});

test('8. 根号非对称双层配对（MathML <msqrt> 无 √ 文本，HTML 层带 √ 字符）', () => {
  const input = [
    '欧氏距离为 ',
    '𝑑',
    '=',
    '𝑥',
    '2',
    '+',
    '𝑦',
    '2',
    'd= √x ',
    '2',
    ' +y ',
    '2',
    ' 。'
  ].join('\n');
  // 验证完整还原根式与平方项
  const out = cleanMathText(input);
  assert.equal(out, '欧氏距离为 d = √(x² + y²)。');
});

test('9. SVG 省略顶标双层配对（MathML 含 → 或 ¯，KaTeX HTML 层用 SVG/border 无对应字符）', () => {
  const input = [
    '速度向量 ',
    '𝑣',
    '→',
    'v 与均值 ',
    '𝑥',
    '¯',
    'x 满足关系。'
  ].join('\n');
  assert.equal(cleanMathText(input), '速度向量 v⃗ 与均值 x̄ 满足关系。');
});

test('10. 多行可伸展大括号符号（⎛⎜⎝ ... ⎞⎟⎠）自动收敛为标准括号', () => {
  const input = [
    '矩阵映射 ',
    '𝑓',
    '(',
    '𝑥',
    ')',
    'f⎛⎜⎝x⎞⎟⎠ 保持不变。'
  ].join('\n');
  assert.equal(cleanMathText(input), '矩阵映射 f(x) 保持不变。');
});

// ----------------------------------------------------------------------------
// 3. 原始 LaTeX 输入解析与转换测试
// ----------------------------------------------------------------------------

test('11. 原始 LaTeX 转换：题目提及的全部典型公式 ($u$, $\\hat{z}$, $\\Delta z = z_{\\text{ctx}} - z_{\\text{base}}$)', () => {
  const input = '轴 $u$，预测 $\\hat{z}$，底部由 $\\Delta z = z_{\\text{ctx}} - z_{\\text{base}}$ 改为 $s = \\hat{z}^\\top u, \\quad u \\propto \\mu_B - \\mu_A$。';
  const expected = '轴 u，预测 ẑ，底部由 Δz = z_ctx − z_base 改为 s = ẑ⊤u, u ∝ μ_B − μ_A。';
  assert.equal(cleanMathText(input), expected);
});

test('12. 原始 LaTeX 复杂表达式：分式、根号、求和积分、双线体、多种顶标与集合关系', () => {
  const tex = '\\forall x \\in \\mathbb{R}^d, \\quad \\tilde{p}(x) = \\frac{1}{\\sqrt{2\\pi}\\sigma} \\exp\\left(-\\frac{(x - \\bar{\\mu})^2}{2\\sigma^2}\\right)';
  assert.equal(
    convertLatexFormula(tex),
    '∀ x ∈ ℝ^d, p̃(x) = 1/(√(2π)σ) exp(−(x − μ̄)²/(2σ²))'
  );
});

test('13. 原始 LaTeX 定界符兼容：$$...$$, \\(...\\), \\[...\\] 以及货币金额 $100 防误伤', () => {
  const input = [
    '预算从 $100 提升到 $200 per GPU。',
    '损失函数 \\(\\mathcal{L}(\\theta) \\leq \\epsilon\\) 收敛到：',
    '\\[\\lim_{t \\to \\infty} \\dot{x}_t = 0\\]'
  ].join('\n');
  const expected = [
    '预算从 $100 提升到 $200 per GPU。',
    '损失函数 L(θ) ≤ ε 收敛到：',
    'lim_(t → ∞) ẋ_t = 0'
  ].join('\n');
  assert.equal(cleanMathText(input), expected);
});

// ----------------------------------------------------------------------------
// 4. 段落结构保护、一元负号、紧凑模式与残缺框选兜底测试
// ----------------------------------------------------------------------------

test('14. 正常段落换行、空行与编号列表严格保留（不误合并）', () => {
  const input = [
    '1. 第一条结论保持独立。',
    '2. 第二条含公式 ',
    '𝛼',
    'α。',
    '',
    '第三段隔着空行，开头即为公式：',
    '𝛽',
    '=',
    '−',
    '1',
    'β=−1'
  ].join('\n');
  const expected = [
    '1. 第一条结论保持独立。',
    '2. 第二条含公式 α。',
    '',
    '第三段隔着空行，开头即为公式：',
    'β = −1'
  ].join('\n');
  assert.equal(cleanMathText(input), expected);
});

test('15. 一元负号与二元减号间距精确区分（s = −x vs a − b vs f(−x)）', () => {
  assert.equal(convertLatexFormula('s = -x + (-y) - z'), 's = −x + (−y) − z');
});

test('16. 紧凑运算符开关（compactOperators: true）', () => {
  const actual = cleanMathText(BENCHMARK_INPUT, { compactOperators: true });
  const expectedCompact = [
    'C1： 标题由 "Unmeasured gene imputation" 改为 "Held-out gene localization"；括注 "(held-out gene)" 改为 "(expression kept)"，明确主设定只遮住空间信息，表达量仍然输入。',
    'C3： 标题由 "State relocalization" 改为 "Within-gene state shift"。',
    '示意图由 Δz 双箭头改为投影：两种状态的 z_base 点云之间画一条状态轴 u，把只用上下文预测的 ẑ 投到轴上得到 s。',
    '底部公式由 Δz=z_ctx−z_base 改为 s=ẑ⊤u, u∝μ_B−μ_A。'
  ].join('\n');
  assert.equal(actual, expectedCompact);
});

test('17. 残缺局部框选兜底：仅复制到单层数学斜体或散落顶标时仍能干净还原', () => {
  const halfSelected = '局部选中了 𝜇 和 𝑧 以及散落的 \nz\n^\n 也能平滑恢复。';
  assert.equal(cleanMathText(halfSelected), '局部选中了 μ 和 z 以及散落的 ẑ 也能平滑恢复。');
});

test('18. 同行紧邻双倍重影消除（MathJax inline assistive-mml 模式：𝑢u, 𝑧^z^, 𝑓(𝑥)=𝑥+1f(x)=x+1）', () => {
  const inlineGhost = '画一条状态轴 𝑢u，预测 𝑧^z^，满足 𝑓(𝑥)=𝑥+1f(x)=x+1。';
  assert.equal(cleanMathText(inlineGhost), '画一条状态轴 u，预测 ẑ，满足 f(x) = x + 1。');
});

test('19. 定积分、显式间距宏 \\, 与复合希腊顶标下标（\\int_0^1 f(x) \\, \\mathrm{d}x 与 \\hat{\\mu}_B）', () => {
  const tex = '积分 $\\int_0^1 f(x) \\, \\mathrm{d}x$ 与估计量 $\\hat{\\mu}_B - \\ddot{x}_t$。';
  assert.equal(cleanMathText(tex), '积分 ∫₀¹ f(x) dx 与估计量 μ̂_B − ẍ_t。');
});

test('20. 复杂括号嵌套、二项式系数与范数符号（\\binom{n}{k}, \\|x - y\\|_2^2）', () => {
  const tex = '组合数 $\\binom{n}{k}$ 与距离 $\\|x - y\\|_2^2 \\geq 0$。';
  assert.equal(cleanMathText(tex), '组合数 C(n, k) 与距离 ‖x − y‖₂² ≥ 0。');
});

// ----------------------------------------------------------------------------
// 5. 多主题卡片图片工坊：乱码逆向转 LaTeX 与公式保护渲染测试
// ----------------------------------------------------------------------------

test('21. 网页重影乱码逆向生成标准 LaTeX 公式（cleanToMarkdownWithLatex 基准样例还原）', () => {
  const res = cleanToMarkdownWithLatex(BENCHMARK_INPUT);
  assert.equal(res.sourceType, 'ghost-reconstructed');
  assert.ok(res.markdown.includes('$\\hat{z}$'), '应还原出 \\hat{z}');
  assert.ok(res.markdown.includes('$\\Delta z = z_{\\mathrm{ctx}}-z_{\\mathrm{base}}$'), '应还原出正体多字母下标 z_{\\mathrm{ctx}}');
  assert.ok(res.markdown.includes('$s = \\hat{z}^{\\top}u, \\; u\\propto \\mu_B-\\mu_A$'), '应还原出转置与比例关系');
});

test('22. 纯裸 LaTeX 公式智能识别并自动升级为独立块级公式 $$...$$', () => {
  const bare = '\\frac{1}{\\sqrt{2\\pi}\\sigma} \\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)';
  const res = cleanToMarkdownWithLatex(bare);
  assert.equal(res.isPureFormula, true);
  assert.equal(res.sourceType, 'bare-latex');
  assert.ok(res.markdown.startsWith('$$\n') && res.markdown.endsWith('\n$$'));
});

test('23. 卡片渲染保护机制：同一段落多个公式含下划线（z_ctx 与 z_base）绝不被 Markdown 误解析为 <em> 斜体', () => {
  const md = cleanToMarkdownWithLatex(BENCHMARK_INPUT).markdown;
  const html = renderMarkdownWithMathToHtml(md, katex, marked, null);
  assert.ok(html.includes('class="katex"'), '应成功生成 KaTeX 印刷级 HTML');
  assert.ok(!html.includes('<em>'), '公式下划线绝不能泄漏触发 Markdown <em> 斜体');
});

test('24. 14 套分类卡片主题完整性与 GFM 表格 + 代码块协同渲染验证', () => {
  assert.equal(CARD_THEMES.length, 14);
  assert.equal(THEME_CATEGORIES.length, 5);
  const cats = new Set(CARD_THEMES.map(t => t.category));
  assert.deepEqual([...cats].sort(), ['dark', 'editorial', 'notebook', 'trendy']);
  const md = '## 标题\n\n| 模型 | 损失 |\n|---|---|\n| A | $\\mathcal{L}_1 + \\mathcal{L}_2$ |\n\n```js\nconst cost = "$100";\n```';
  const html = renderMarkdownWithMathToHtml(md, katex, marked, null);
  assert.ok(html.includes('<table>'), '应正确渲染 GFM 表格');
  assert.ok(html.includes('class="mc-math-inline"'), '表格内公式应正常渲染');
  assert.ok(html.includes('"$100"') || html.includes('&quot;$100&quot;'), '代码块内部的 $ 不应被当成公式破坏');
});

test('25. 跨多行 $$...$$ 块级公式保护：内部下标（如 \\sqrt{d_k}）绝不被误插入 $ 导致 KaTeX 报错', () => {
  const doc = '注意力公式：\n\n$$\n\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt{d_k}}\\right)V\n$$\n\n其中 z_base 为基线。';
  const res = cleanToMarkdownWithLatex(doc);
  assert.ok(!res.markdown.includes('$d_k$'), '多行 $$ 块内部的 d_k 不应被包裹 $');
  assert.ok(res.markdown.includes('$z_{\\mathrm{base}}$'), '正文外部的裸 z_base 仍正常提升为公式');
  const html = renderMarkdownWithMathToHtml(res.markdown, katex, marked, null);
  assert.ok(!html.includes('katex-error'), 'KaTeX 渲染跨行公式应零语法错误');
});

test('26. 多卡横线安全切分（splitMarkdownIntoSlides）：识别顶层 --- 并忽略代码块与表格分隔线', () => {
  const multiMd = [
    '# 第一页',
    '| A | B |',
    '|---|---|',
    '| 1 | 2 |',
    '---',
    '## 第二页',
    '```yaml',
    '---',
    'key: val',
    '```',
    '---',
    '## 第三页 $x^2$'
  ].join('\n');
  const slides = splitMarkdownIntoSlides(multiMd);
  assert.equal(slides.length, 3);
  assert.ok(slides[0].includes('|---|---|'), '表格分隔行不应触发分页');
  assert.ok(slides[1].includes('key: val'), '代码块内部的 --- 不应触发分页');
  assert.ok(slides[2].includes('第三页'), '第三页内容完整');
});

test('27. 主题专属结构顶栏渲染（备忘录、方格线圈孔、赛博终端、日系杂志）与 XSS 转义防护', () => {
  const notesChrome = renderThemeChromeHtml('apple-notes', { showChrome: true, headerText: '' });
  assert.ok(notesChrome.includes('mc-chrome-notes') && notesChrome.includes('备忘录'));

  const spiralChrome = renderThemeChromeHtml('grid-notebook', { showChrome: true, headerText: '<script>x</script>' });
  assert.ok(spiralChrome.includes('mc-hole') && spiralChrome.includes('&lt;script&gt;'));

  const termChrome = renderThemeChromeHtml('cyber-terminal', { showChrome: true });
  assert.ok(termChrome.includes('mc-chrome-terminal') && termChrome.includes('zsh'));

  const magChrome = renderThemeChromeHtml('jp-magazine', { showChrome: true });
  assert.ok(magChrome.includes('mc-mag-double-rule'));
});

test('28. 页脚自定义署名与多卡页码角标（默认留空零水印）', () => {
  assert.equal(renderCardFooterHtml({ footerText: '', showPageNum: true, slideIndex: 0, slideTotal: 1 }), '');
  const footer = renderCardFooterHtml({ footerText: '@MathClean', showPageNum: true, slideIndex: 1, slideTotal: 3 });
  assert.ok(footer.includes('@MathClean') && footer.includes('02 / 03'));
});

test('29. 跨多行单 $...$ 与 \\boxed / \\hat 宏联合回归测试（覆盖用户真实截图场景 + 跨行金额防误伤）', () => {
  const userScreenshotInput = [
    '训练结束后，模型参数已经固定：',
    '$f_{\\theta^*}$',
    '现在输入真实实验测量的蛋白质投影：',
    '$s_1^{real},s_2^{real},\\ldots,s_m^{real}$',
    '直接前向传播：',
    '$\\boxed{',
    '\\hat X_i=f_{\\theta^*}(s_i^{real})',
    '}$',
    '例如：'
  ].join('\n');

  const plainOut = cleanMathText(userScreenshotInput);
  const expectedPlain = [
    '训练结束后，模型参数已经固定：',
    'f_(θ*)',
    '现在输入真实实验测量的蛋白质投影：',
    's_1^real, s_2^real, ..., s_m^real',
    '直接前向传播：',
    'X̂_i = f_(θ*)(s_i^real)',
    '例如：'
  ].join('\n');
  assert.equal(plainOut, expectedPlain);

  // 同时校验精美图片卡片模式下 KaTeX 成功渲染出实线方框 .boxed 且零语法错误
  const mdInfo = cleanToMarkdownWithLatex(userScreenshotInput);
  const cardHtml = renderMarkdownWithMathToHtml(mdInfo.markdown, katex, marked, null);
  assert.ok(!cardHtml.includes('katex-error'), '卡片模式渲染跨行 \\boxed 应零错误');
  assert.ok(cardHtml.includes('fbox'), '卡片模式应生成 KaTeX fbox 实线方框样式');

  // 跨行普通美元金额防误伤校验
  const currencyText = '第一阶段成本 $100\n第二阶段成本 $200。';
  assert.equal(cleanMathText(currencyText), currencyText);
});

test('30. 可选「去除空行」功能（removeEmptyLines: true / false）测试', () => {
  const spacedInput = '第一段：$x^2$\n\n\n第二段：$\\hat{z}$\n   \n第三段结论。';
  assert.equal(
    cleanMathText(spacedInput, { removeEmptyLines: false }),
    '第一段：x²\n\n\n第二段：ẑ\n\n第三段结论。'
  );
  assert.equal(
    cleanMathText(spacedInput, { removeEmptyLines: true }),
    '第一段：x²\n第二段：ẑ\n第三段结论。'
  );
});

test('31. 智能「去除空格」（removeSpaces: true）：清理汉字间、中西文、标点与算符空格，精准保留英文单词与函数空格', () => {
  const raw = [
    'C1： 标题由 "Unmeasured gene imputation" 改为 "Held-out gene localization" 。',
    '模 型 参 数 固定为 $a = \\sin x + ( y - 1 )$，投影至 状态轴 $u$ 。'
  ].join('\n');

  const out = cleanMathText(raw, { removeSpaces: true });
  assert.equal(
    out,
    [
      'C1：标题由"Unmeasured gene imputation"改为"Held-out gene localization"。',
      '模型参数固定为a=sin x+(y−1)，投影至状态轴u。'
    ].join('\n')
  );
});

test('32. Unicode 真上下标模式（subscriptMode: unicode）与纯符号模式（underscore）校验', () => {
  const tex = '$s_1^{real}, s_2^{real}, \\ldots, s_m^{real}$ 与 $x_{i+1}^{2n} + e^{-x}$ 以及缺字保护 $z_{\\text{ctx}} + f_{\\theta^*}$';

  assert.equal(
    cleanMathText(tex, { subscriptMode: 'unicode' }),
    's₁ʳᵉᵃˡ, s₂ʳᵉᵃˡ, ..., sₘʳᵉᵃˡ 与 xᵢ₊₁²ⁿ + e⁻ˣ 以及缺字保护 z_ctx + f_(θ*)'
  );

  assert.equal(
    cleanMathText('$x_1^2 + z_{\\text{ctx}}^\\top$', { subscriptMode: 'underscore' }),
    'x_1^2 + z_ctx^⊤'
  );
});

test('33. 富文本真上下标模式（cleanMathRich）：100% 渲染原生 <sub>/<sup> 标签且严格防 XSS', () => {
  const input = '参数 $f_{\\theta^*}$ 与 $s_1^{real}$ 及 $z_{\\text{ctx}}$，危险标签 <img src=x onerror=alert(1)>';
  const res = cleanMathRich(input, '', { removeSpaces: true });

  assert.equal(
    res.html,
    '参数f<sub>θ<sup>*</sup></sub>与s<sub>1</sub><sup>real</sup>及z<sub>ctx</sub>，危险标签&lt;img src=x onerror=alert(1)&gt;'
  );
  assert.ok(res.clipboardHtml.includes('<sub>ctx</sub>'));
  assert.equal(
    res.text,
    '参数f_(θ*)与s₁ʳᵉᵃˡ及z_ctx，危险标签<img src=x onerror=alert(1)>'
  );
});

test('34. 可伸展带标注箭头（\\xrightarrow / \\xleftarrow）与 \\overset / \\underset 回归测试', () => {
  const spatialSample = [
    '例如，中间切片做了 Spatial Transcriptomics：',
    '$X_{\\mathrm{RNA}}\\in\\mathbb R^{N\\times G}$',
    '这里已经有每个 spot 的真实基因表达量。',
    '',
    '作者可以直接利用这些已测得的空间分布，构建训练样本：',
    '$X_{\\mathrm{RNA}}',
    '\\xrightarrow{\\text{模拟微流控投影}}',
    's_{\\mathrm{RNA}}$',
    '然后训练：',
    '$s_{\\mathrm{RNA}}\\rightarrow X_{\\mathrm{RNA}}$'
  ].join('\n');

  assert.equal(
    cleanMathText(spatialSample, { subscriptMode: 'underscore' }),
    [
      '例如，中间切片做了 Spatial Transcriptomics：',
      'X_RNA ∈ ℝ^(N×G)',
      '这里已经有每个 spot 的真实基因表达量。',
      '',
      '作者可以直接利用这些已测得的空间分布，构建训练样本：',
      'X_RNA —[模拟微流控投影]→ s_RNA',
      '然后训练：',
      's_RNA → X_RNA'
    ].join('\n')
  );

  // 验证可选下标参数 [sub]{sup} 与 \overset / \underset / \stackrel
  assert.equal(
    cleanMathText('$A \\xrightarrow[n\\to\\infty]{\\text{收敛}} B \\xLeftarrow{\\text{逆推}} C$'),
    'A —[收敛 / n → ∞]→ B ⇐[逆推]= C'
  );
  assert.equal(
    cleanMathText('$\\underset{x\\to 0}{\\lim} f(x) \\overset{\\text{投影}}{\\longrightarrow} y \\stackrel{\\Delta}{=} z$'),
    'lim_(x → 0) f(x) —[投影]→ y ≜ z'
  );

  // 验证富文本模式与精美图片卡片 KaTeX 渲染均零报错
  const richOut = cleanMathRich('$X_{\\mathrm{RNA}}\\xrightarrow{\\text{模拟微流控投影}}s_{\\mathrm{RNA}}$');
  assert.equal(richOut.html, 'X<sub>RNA</sub> —[模拟微流控投影]→ s<sub>RNA</sub>');

  const mdInfo = cleanToMarkdownWithLatex(spatialSample);
  const cardHtml = renderMarkdownWithMathToHtml(mdInfo.markdown, katex, marked, null);
  assert.ok(!cardHtml.includes('katex-error'), '卡片模式渲染跨行 \\xrightarrow 应零错误');
});

test('35. 多公式按序提取（extractFormulasFromMarkdown）与 \\begin{equation} 环境支持测试', () => {
  const doc = [
    '设特征投影满足 $Perf_{\\mathrm{lin}}(Z) \\propto I_{\\mathrm{linear}}(Y; Z) \\le I(Y; Z)$，且目标方程为：',
    '\\begin{equation}',
    '\\label{eq:main}',
    '\\mathcal{L}(\\theta) = \\sum_{i=1}^n \\|f_{\\theta}(x_i) - y_i\\|_2^2',
    '\\end{equation}',
    '```python',
    'cost = "$100 + $200" # 代码块内部绝不应被误提取为公式',
    '```',
    '最终收敛于 $\\theta^*$。'
  ].join('\n');

  assert.equal(
    cleanMathText('\\begin{equation}\\label{eq:1} E = mc^2 \\tag{1} \\end{equation}'),
    'E = mc² (1)'
  );

  const mdInfo = cleanToMarkdownWithLatex(doc);
  const list = extractFormulasFromMarkdown(mdInfo.markdown);
  assert.equal(list.length, 3);
  assert.equal(list[0].tex, 'Perf_{\\mathrm{lin}}(Z) \\propto I_{\\mathrm{linear}}(Y; Z) \\le I(Y; Z)');
  assert.equal(list[0].displayMode, false);
  assert.ok(list[1].tex.includes('\\mathcal{L}(\\theta)') && !list[1].tex.includes('\\label'));
  assert.equal(list[1].displayMode, true);
  assert.equal(list[2].tex, '\\theta^*');
});

test('36. 6 种 LaTeX 定界符格式包装（formatLatexWithDelimiter）完整对齐校验', () => {
  const src = '$$ Perf_{\\mathrm{lin}}(Z) \\le I(Y; Z) $$';
  assert.equal(formatLatexWithDelimiter(src, 'raw'), 'Perf_{\\mathrm{lin}}(Z) \\le I(Y; Z)');
  assert.equal(formatLatexWithDelimiter(src, 'inline-dollar'), '$Perf_{\\mathrm{lin}}(Z) \\le I(Y; Z)$');
  assert.equal(formatLatexWithDelimiter(src, 'display-dollar'), '$$ Perf_{\\mathrm{lin}}(Z) \\le I(Y; Z) $$');
  assert.equal(formatLatexWithDelimiter(src, 'inline-paren'), '\\(Perf_{\\mathrm{lin}}(Z) \\le I(Y; Z)\\)');
  assert.equal(formatLatexWithDelimiter(src, 'display-bracket'), '\\[ Perf_{\\mathrm{lin}}(Z) \\le I(Y; Z) \\]');
  assert.equal(
    formatLatexWithDelimiter(src, 'equation'),
    '\\begin{equation}\nPerf_{\\mathrm{lin}}(Z) \\le I(Y; Z)\n\\end{equation}'
  );
});

test('37. Word 原生公式纯净 MathML 生成（无 annotation 尾巴）与 \\textcolor 局部染色校验', () => {
  const mml = latexToWordMathML('Perf_{\\mathrm{lin}}(Z) \\propto \\textcolor{#e11d48}{I_{\\mathrm{linear}}(Y; Z)}', katex);
  assert.ok(mml.startsWith('<math') && mml.endsWith('</math>'), '应为独立根级 <math> 节点');
  assert.ok(mml.includes('xmlns="http://www.w3.org/1998/Math/MathML"'), '必须包含标准 MathML 命名空间');
  assert.ok(!mml.includes('<annotation'), '必须剥离 <annotation> 防止粘贴进 Word 带源码尾巴');
  assert.ok(!mml.includes('<semantics>'), '必须解包 <semantics> 提升 Word OMML 转换兼容性');

  // 校验 KaTeX HTML 渲染 \textcolor 局部高亮且纯文本清洗自动忽略颜色壳
  const coloredHtml = katex.renderToString('x + \\textcolor{#e11d48}{\\theta^*}', { throwOnError: false });
  assert.ok(coloredHtml.includes('#e11d48'));
  assert.equal(cleanMathText('$x + \\textcolor{#e11d48}{\\theta^*}$'), 'x + θ*');
});

console.log(`\n------------------------------------------------------------`);
console.log(` 测试汇总：通过 ${passed} 项，失败 ${failed} 项`);
console.log(`------------------------------------------------------------\n`);

if (failed > 0) {
  process.exit(1);
}
