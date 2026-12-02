/**
 * 构建 MathClean 3.0 · Apple Bento × macOS Studio 版 index.html
 * 设计规范：基于 ui-ux-pro-max (bento-box-grid + apple-native-experience)
 * 特性：
 *   - 54px 单行悬浮胶囊顶栏 + 正宗 macOS 分段控制器
 *   - 上下文自适应 Bento 岛屿工作台（纯文本对称双岛 / 图片卡片三栏左输入+中画布+右独立 Inspector）
 *   - 14 套主题双列微缩色卡网格（零横向滚动条）+ iOS/macOS 拨动开关 + 全功能无损 PNG/SVG 导出
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const dir = __dirname;
const cleanerCode = fs.readFileSync(path.join(dir, 'cleaner.js'), 'utf8');
const cardRendererCode = fs.readFileSync(path.join(dir, 'card-renderer.js'), 'utf8');

const faviconSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
  '<rect width="64" height="64" rx="15" fill="#1d1d1f"/>',
  '<rect x="2" y="2" width="60" height="60" rx="13" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>',
  '<path d="M21 22 L32 13 L43 22" fill="none" stroke="#0a84ff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>',
  '<path d="M20 30 H42 L20 49 H43" fill="none" stroke="#f5f5f7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  '</svg>'
].join('');

const faviconDataUri = 'data:image/svg+xml,' + encodeURIComponent(faviconSvg.replace(/\s+/g, ' ').trim());

const htmlTemplate = String.raw`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MathClean · AI 公式乱码清洗 &amp; 多主题知识卡片工坊</title>
  <meta name="description" content="一键消除 ChatGPT、Claude、Gemini、DeepSeek 网页复制数学公式的双倍重影与断行乱码，支持转为干净纯文本 Unicode，或使用 14 套高颜值主题将 Markdown 与公式导出为高清 PNG / SVG 知识卡片。" />
  <meta property="og:title" content="MathClean · AI 公式乱码清洗 &amp; 14 主题公式卡片工坊" />
  <meta property="og:description" content="粘贴一次，既可复制干净纯文本 Unicode，也可一键生成方格演草本、苹果备忘录、波普粗野、暖陶人文、学术三线表等 14 套主题高清公式卡片，支持 --- 多卡拆分与 PNG/SVG 零水印导出。" />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="#f5f5f7" />
  <link rel="icon" type="image/svg+xml" href="__FAVICON_DATA_URI__" />
  <link rel="stylesheet" href="vendor/katex/katex.min.css" />
  <script>
    (function () {
      try {
        var saved = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
        var theme = saved.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', theme);
      } catch (_) {}
    })();
  </script>
  <style>
    /* =========================================================================
       1. Apple Bento & macOS Native Design Tokens (ui-ux-pro-max)
       ========================================================================= */
    :root, html[data-theme="light"] {
      color-scheme: light;
      --bg-app: #f5f5f7;
      --surface-island: #ffffff;
      --surface-island-translucent: rgba(255, 255, 255, 0.86);
      --surface-grouped: #f2f2f7;
      --surface-grouped-hover: #e5e5ea;
      --surface-control: #ffffff;
      --surface-canvas: #f8f8fa;
      --canvas-dot: rgba(0, 0, 0, 0.08);
      --checker-a: #f2f2f7;
      --checker-b: #e5e5ea;

      --border-island: rgba(0, 0, 0, 0.065);
      --border-subtle: rgba(0, 0, 0, 0.08);
      --border-strong: rgba(0, 0, 0, 0.15);

      --text-primary: #1d1d1f;
      --text-secondary: #48484a;
      --text-muted: #6e6e73;

      --accent: #0071e3;
      --accent-hover: #0077ed;
      --accent-soft: rgba(0, 113, 227, 0.10);
      --accent-border: rgba(0, 113, 227, 0.28);
      --focus-ring: rgba(0, 113, 227, 0.32);

      --success: #1d8348;
      --success-bg: #eafaf1;
      --success-border: rgba(29, 131, 72, 0.28);
      --danger: #d70015;
      --danger-soft: rgba(215, 0, 21, 0.08);

      --shadow-island: 0 2px 12px rgba(0, 0, 0, 0.035), 0 1px 2px rgba(0, 0, 0, 0.03);
      --shadow-seg: 0 1px 4px rgba(0, 0, 0, 0.08), 0 0.5px 1px rgba(0, 0, 0, 0.05);
      --shadow-toast: 0 12px 32px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);

      --radius-island: 20px;
      --radius-group: 12px;
      --radius-control: 10px;
      --radius-pill: 999px;

      --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
      --font-serif: "Cambria", "Georgia", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
      --font-math-text: "Segoe UI", "Cambria Math", "STIX Two Math", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
      --font-mono: "SF Mono", "JetBrains Mono", "Cascadia Code", "Consolas", monospace;
    }

    html[data-theme="dark"] {
      color-scheme: dark;
      --bg-app: #0b0b0e;
      --surface-island: #1c1c1e;
      --surface-island-translucent: rgba(28, 28, 30, 0.86);
      --surface-grouped: #2c2c2e;
      --surface-grouped-hover: #3a3a3c;
      --surface-control: #3a3a3c;
      --surface-canvas: #141416;
      --canvas-dot: rgba(255, 255, 255, 0.09);
      --checker-a: #161618;
      --checker-b: #222226;

      --border-island: rgba(255, 255, 255, 0.085);
      --border-subtle: rgba(255, 255, 255, 0.09);
      --border-strong: rgba(255, 255, 255, 0.18);

      --text-primary: #f5f5f7;
      --text-secondary: #d1d1d6;
      --text-muted: #98989d;

      --accent: #0a84ff;
      --accent-hover: #409cff;
      --accent-soft: rgba(10, 132, 255, 0.16);
      --accent-border: rgba(10, 132, 255, 0.38);
      --focus-ring: rgba(10, 132, 255, 0.40);

      --success: #30d158;
      --success-bg: rgba(48, 209, 88, 0.14);
      --success-border: rgba(48, 209, 88, 0.35);
      --danger: #ff453a;
      --danger-soft: rgba(255, 69, 58, 0.14);

      --shadow-island: 0 8px 24px rgba(0, 0, 0, 0.32), 0 1px 2px rgba(0, 0, 0, 0.24);
      --shadow-seg: 0 2px 6px rgba(0, 0, 0, 0.35);
      --shadow-toast: 0 16px 38px rgba(0, 0, 0, 0.55);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: var(--font-sans);
      background-color: var(--bg-app);
      color: var(--text-primary);
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      padding: 12px 16px;
      gap: 12px;
      -webkit-font-smoothing: antialiased;
    }

    @media (min-width: 1160px) {
      body {
        height: 100dvh;
        overflow: hidden;
      }
    }

    a:focus-visible,
    button:focus-visible,
    select:focus-visible,
    input:focus-visible,
    textarea:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }

    .icon {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      stroke: currentColor;
      stroke-width: 1.85;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
    .icon-sm { width: 14px; height: 14px; }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
      background: var(--border-strong);
      border-radius: var(--radius-pill);
    }

    /* =========================================================================
       2. 顶部单行悬浮导航岛 (54px Bento Topbar)
       ========================================================================= */
    .topbar {
      max-width: 1760px;
      width: 100%;
      margin: 0 auto;
      min-height: 54px;
      padding: 7px 12px 7px 14px;
      background: var(--surface-island-translucent);
      backdrop-filter: saturate(180%) blur(18px);
      -webkit-backdrop-filter: saturate(180%) blur(18px);
      border: 1px solid var(--border-island);
      border-radius: 18px;
      box-shadow: var(--shadow-island);
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .brand-logo {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      flex-shrink: 0;
      display: block;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
    }

    .brand-title {
      font-size: 0.98rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text-primary);
      white-space: nowrap;
    }

    .brand-sep {
      color: var(--border-strong);
      font-weight: 400;
      user-select: none;
    }

    .brand-tagline {
      font-size: 0.79rem;
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    @media (max-width: 1240px) {
      .brand-sep, .brand-tagline { display: none; }
    }

    /* macOS 触感分段控制器 */
    .seg-control {
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: 11px;
      background: var(--surface-grouped);
      gap: 2px;
    }

    .seg-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 8.5px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
    }

    .seg-btn:hover {
      color: var(--text-primary);
    }

    .seg-btn.active {
      background: var(--surface-control);
      color: var(--text-primary);
      box-shadow: var(--shadow-seg);
    }

    .seg-btn.active .icon {
      color: var(--accent);
    }

    .topbar-right {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
    }

    @media (max-width: 860px) {
      .topbar {
        grid-template-columns: 1fr auto;
        padding: 10px 12px;
      }
      .seg-control {
        grid-column: 1 / -1;
        order: 3;
        width: 100%;
      }
      .seg-btn {
        flex: 1;
        justify-content: center;
      }
    }

    /* =========================================================================
       3. 通用胶囊按钮、下拉框与 Apple iOS 拨动开关
       ========================================================================= */
    button, select, input[type="text"] {
      font-family: inherit;
      font-size: 0.81rem;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 34px;
      padding: 0 13px;
      border-radius: var(--radius-control);
      border: 1px solid transparent;
      background: var(--surface-grouped);
      color: var(--text-primary);
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease, border-color 0.15s ease;
    }

    .btn:hover:not(:disabled) {
      background: var(--surface-grouped-hover);
    }

    .btn:active:not(:disabled) {
      transform: scale(0.98);
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* 唯一主行动点按钮 (Primary CTA) */
    .btn-primary {
      background: var(--accent);
      color: #ffffff;
      box-shadow: 0 1px 3px rgba(0, 113, 227, 0.25);
    }

    .btn-primary:hover:not(:disabled) {
      background: var(--accent-hover);
      color: #ffffff;
    }

    .btn.copied {
      background: var(--success-bg) !important;
      border-color: var(--success-border) !important;
      color: var(--success) !important;
      box-shadow: none !important;
    }

    .btn-ghost-danger {
      height: 28px;
      padding: 0 10px;
      border-radius: 8px;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.77rem;
      font-weight: 500;
    }

    .btn-ghost-danger:hover:not(:disabled) {
      background: var(--danger-soft);
      color: var(--danger);
    }

    .icon-btn {
      width: 34px;
      height: 34px;
      border-radius: var(--radius-control);
      border: 1px solid transparent;
      background: var(--surface-grouped);
      color: var(--text-secondary);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .icon-fill {
      fill: currentColor;
      stroke: none;
    }

    .icon-btn:hover {
      background: var(--surface-grouped-hover);
      color: var(--text-primary);
    }

    .icon-btn.active-toggle {
      background: var(--accent-soft);
      color: var(--accent);
      border-color: var(--accent-border);
    }

    html[data-theme="dark"] .icon-sun { display: block; }
    html[data-theme="dark"] .icon-moon { display: none; }
    html:not([data-theme="dark"]) .icon-sun { display: none; }
    html:not([data-theme="dark"]) .icon-moon { display: block; }

    .bento-select {
      height: 34px;
      padding: 0 28px 0 11px;
      border-radius: var(--radius-control);
      border: 1px solid transparent;
      background-color: var(--surface-grouped);
      color: var(--text-primary);
      font-weight: 500;
      cursor: pointer;
      appearance: none;
      -webkit-appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238e8e93' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 9px center;
      transition: background-color 0.15s ease;
    }

    .bento-select:hover {
      background-color: var(--surface-grouped-hover);
    }

    .bento-select-sm {
      height: 30px;
      padding: 0 25px 0 9px;
      border-radius: 8px;
      font-size: 0.77rem;
    }

    /* =========================================================================
       4. Bento 模块化主工作台 (双栏纯文本 ↔ 三栏卡片工坊)
       ========================================================================= */
    .workspace {
      max-width: 1760px;
      width: 100%;
      margin: 0 auto;
      flex: 1;
      min-height: 0;
      display: grid;
      gap: 12px;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }

    .workspace[data-mode="formula"] {
      grid-template-columns: minmax(290px, 0.82fr) minmax(460px, 1.38fr);
    }

    .workspace[data-mode="card"] {
      grid-template-columns: minmax(280px, 0.85fr) minmax(460px, 1.5fr) 316px;
    }

    .workspace[data-mode="card"][data-inspector="collapsed"] {
      grid-template-columns: minmax(300px, 0.85fr) minmax(500px, 1.65fr);
    }

    .workspace[data-mode="plain"] .inspector-island,
    .workspace[data-mode="formula"] .inspector-island,
    .workspace[data-mode="card"][data-inspector="collapsed"] .inspector-island {
      display: none;
    }

    /* 局部上色快捷条仅在纯净公式图与知识卡片模式下展示 */
    .workspace[data-mode="plain"] .color-hl-bar {
      display: none;
    }

    @media (max-width: 1159px) {
      .workspace,
      .workspace[data-mode="card"],
      .workspace[data-mode="card"][data-inspector="collapsed"] {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
      }
      .workspace[data-mode="card"]:not([data-inspector="collapsed"]) .inspector-island {
        grid-column: 1 / -1;
      }
      .bento-island {
        min-height: 460px;
      }
      .inspector-island {
        min-height: auto;
      }
    }

    @media (max-width: 820px) {
      body { padding: 8px 10px; gap: 10px; }
      .workspace,
      .workspace[data-mode="card"],
      .workspace[data-mode="card"][data-inspector="collapsed"] {
        grid-template-columns: 1fr;
      }
      .bento-island { min-height: 320px; }
      .topbar-paste-text { display: none; }
    }

    .bento-island {
      background: var(--surface-island);
      border: 1px solid var(--border-island);
      border-radius: var(--radius-island);
      box-shadow: var(--shadow-island);
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }

    .input-island:focus-within {
      border-color: var(--accent-border);
      box-shadow: var(--shadow-island), 0 0 0 3px var(--accent-soft);
    }

    .island-head {
      min-height: 48px;
      padding: 8px 14px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }

    .island-title-group {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--border-strong);
      flex-shrink: 0;
      transition: background-color 0.2s ease;
    }

    .status-dot.ready {
      background: var(--success);
    }

    .island-title {
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text-primary);
      white-space: nowrap;
    }

    .island-sub-pill {
      font-size: 0.74rem;
      font-weight: 500;
      color: var(--text-muted);
      padding: 2px 8px;
      border-radius: var(--radius-pill);
      background: var(--surface-grouped);
      white-space: nowrap;
    }

    .island-actions {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .island-foot {
      min-height: 34px;
      padding: 6px 15px;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.74rem;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }

    .foot-stats {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }

    .foot-stats strong {
      color: var(--text-secondary);
      font-family: var(--font-mono);
      font-weight: 600;
    }

    .foot-privacy {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--text-muted);
    }
    .foot-privacy .icon { color: var(--success); width: 13px; height: 13px; }

    textarea {
      flex: 1;
      width: 100%;
      border: none;
      outline: none !important;
      resize: none;
      padding: 16px 18px;
      background: transparent;
      color: var(--text-primary);
      font-family: var(--font-math-text);
      font-size: 0.94rem;
      line-height: 1.72;
    }

    @media (max-width: 820px) {
      textarea { font-size: 16px; }
    }

    textarea::placeholder {
      color: var(--text-muted);
      opacity: 0.75;
    }

    /* =========================================================================
       5. 纯文本输出视图专属内嵌设置条 (仅在纯文本模式显示)
       ========================================================================= */
    .plain-view-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    .plain-prefs-bar {
      margin: 10px 14px 0;
      padding: 7px 12px;
      border-radius: var(--radius-group);
      background: var(--surface-grouped);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 14px;
      font-size: 0.78rem;
      color: var(--text-secondary);
      flex-shrink: 0;
    }

    .plain-checks, .plain-selects {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }

    .check-label {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      user-select: none;
      font-weight: 500;
    }

    .check-label input[type="checkbox"] {
      width: 14px;
      height: 14px;
      accent-color: var(--accent);
      cursor: pointer;
    }

    .inline-select-label {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--text-muted);
    }

    .inline-select-label select {
      background-color: var(--surface-island);
    }

    /* 富文本真上下标所见即所得预览区 (Word / PPT 专用模式) */
    .output-rich-area {
      flex: 1;
      width: 100%;
      overflow-y: auto;
      padding: 16px 18px;
      color: var(--text-primary);
      font-family: var(--font-math-text);
      font-size: 0.94rem;
      line-height: 1.78;
      word-wrap: break-word;
      overflow-wrap: break-word;
      user-select: text;
    }

    @media (max-width: 820px) {
      .output-rich-area { font-size: 16px; }
    }

    .output-rich-area:empty::before {
      content: attr(data-placeholder);
      color: var(--text-muted);
      opacity: 0.75;
    }

    .output-rich-area sub,
    .output-rich-area sup {
      font-size: 0.74em;
      line-height: 0;
      position: relative;
      vertical-align: baseline;
    }

    .output-rich-area sup { top: -0.45em; }
    .output-rich-area sub { bottom: -0.24em; }

    /* =========================================================================
       5b. 左侧公式局部高亮上色条 & 中间「纯净公式图 (贴PPT)」专精工坊
       ========================================================================= */
    .color-hl-bar {
      margin: 8px 14px 0;
      padding: 6px 11px;
      border-radius: 10px;
      background: var(--surface-grouped);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.76rem;
      color: var(--text-muted);
      flex-shrink: 0;
    }

    .hl-swatches {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }

    .hl-dot-btn {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 255, 255, 0.75);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      cursor: pointer;
      transition: transform 0.14s ease;
    }

    .hl-dot-btn:hover {
      transform: scale(1.16);
    }

    .hl-clear-btn {
      border: none;
      background: var(--surface-island);
      color: var(--text-secondary);
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 0.73rem;
      font-weight: 500;
      cursor: pointer;
      border: 1px solid var(--border-subtle);
    }

    .hl-clear-btn:hover {
      color: var(--danger);
      border-color: var(--danger-soft);
    }

    .formula-studio-wrap {
      flex: 1;
      display: none;
      flex-direction: column;
      min-height: 0;
      overflow: hidden;
    }

    .formula-studio-wrap.active {
      display: flex;
    }

    .formula-prefs-bar {
      margin: 10px 14px 0;
      padding: 8px 12px;
      border-radius: var(--radius-group);
      background: var(--surface-grouped);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 14px;
      font-size: 0.77rem;
      color: var(--text-secondary);
      flex-shrink: 0;
    }

    .f-pref-group {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .mini-seg {
      display: inline-flex;
      padding: 2px;
      border-radius: 8px;
      background: var(--surface-island);
      border: 1px solid var(--border-subtle);
      gap: 2px;
    }

    .mini-seg-btn {
      border: none;
      background: transparent;
      color: var(--text-muted);
      padding: 3px 9px;
      border-radius: 6px;
      font-size: 0.74rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mini-seg-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
    }

    .fg-color-dot {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 1.5px solid var(--border-strong);
      cursor: pointer;
      position: relative;
      transition: transform 0.12s ease;
    }

    .fg-color-dot.active {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .formula-list-viewport {
      flex: 1;
      overflow-y: auto;
      padding: 16px 14px 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .formula-items-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .formula-tile {
      border: 1px solid var(--border-subtle);
      border-radius: 14px;
      background: var(--surface-island);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.025);
    }

    .formula-preview-well {
      padding: 22px 18px;
      overflow-x: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: var(--surface-canvas);
      background-image:
        linear-gradient(45deg, var(--checker-b) 25%, transparent 25%),
        linear-gradient(-45deg, var(--checker-b) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, var(--checker-b) 75%),
        linear-gradient(-45deg, transparent 75%, var(--checker-b) 75%);
      background-size: 16px 16px;
      background-position: 0 0, 0 8px, 8px -8px, -8px 0;
    }

    /* 当公式字色选为纯白字时，自动将预览槽切为暗夜棋盘格，确保白字公式一目了然 */
    .formula-preview-well.dark-well {
      background-color: #16181d;
      background-image:
        linear-gradient(45deg, #22252d 25%, transparent 25%),
        linear-gradient(-45deg, #22252d 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #22252d 75%),
        linear-gradient(-45deg, transparent 75%, #22252d 75%);
    }

    /* 真正被截图导出的纯净无框公式节点 (.pure-formula-stage) —— 紧贴字形 fit-content 零外框零阴影 */
    .pure-formula-stage {
      display: inline-block;
      width: fit-content;
      max-width: none;
      line-height: 1.35;
    }

    .pure-formula-stage[data-fpad="tight"] { padding: 10px 16px; }
    .pure-formula-stage[data-fpad="normal"] { padding: 20px 28px; }

    .pure-formula-stage .katex-display {
      margin: 0 !important;
    }

    .formula-tile-bar {
      padding: 8px 12px;
      background: var(--surface-grouped);
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .formula-code-preview {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      flex: 1;
    }

    .formula-idx-pill {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--text-muted);
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--surface-island);
      border: 1px solid var(--border-subtle);
      flex-shrink: 0;
    }

    .formula-tex-snippet {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--text-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .formula-tile-actions {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .btn-xs {
      height: 28px;
      padding: 0 10px;
      border-radius: 8px;
      font-size: 0.75rem;
      background: var(--surface-island);
      border: 1px solid var(--border-subtle);
    }

    .btn-xs.btn-primary {
      background: var(--accent);
      border-color: transparent;
      color: #ffffff;
    }

    /* =========================================================================
       6. 卡片画布大岛 (纯净画室视口 + 友好空状态引导)
       ========================================================================= */
    .card-studio-wrap {
      flex: 1;
      display: none;
      flex-direction: column;
      min-height: 0;
      overflow: hidden;
    }

    .card-studio-wrap.active {
      display: flex;
    }

    .header-divider {
      width: 1px;
      height: 18px;
      background: var(--border-subtle);
      margin: 0 2px;
    }

    .card-viewport {
      flex: 1;
      overflow: auto;
      padding: 28px 22px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
      background-color: var(--surface-canvas);
      background-image: radial-gradient(var(--canvas-dot) 1px, transparent 1px);
      background-size: 18px 18px;
    }

    .card-viewport.transparent-grid {
      background-image:
        linear-gradient(45deg, var(--checker-b) 25%, transparent 25%),
        linear-gradient(-45deg, var(--checker-b) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, var(--checker-b) 75%),
        linear-gradient(-45deg, transparent 75%, var(--checker-b) 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;
      background-color: var(--checker-a);
    }

    .card-empty-card {
      margin: auto;
      max-width: 420px;
      padding: 32px 28px;
      border-radius: 20px;
      background: var(--surface-island);
      border: 1px solid var(--border-island);
      box-shadow: var(--shadow-island);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .empty-icon-box {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: var(--accent-soft);
      color: var(--accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .card-empty-card h3 {
      font-size: 0.96rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .card-empty-card p {
      font-size: 0.81rem;
      line-height: 1.65;
      color: var(--text-muted);
    }

    .empty-quick-actions {
      margin-top: 4px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
    }

    .slides-stack {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 26px;
      width: 100%;
    }

    .slide-item-wrap {
      position: relative;
      max-width: 100%;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
    }

    .slide-hover-bar {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 10;
      display: flex;
      gap: 4px;
      padding: 4px;
      border-radius: 10px;
      background: rgba(28, 28, 30, 0.78);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      opacity: 0;
      transition: opacity 0.16s ease;
    }

    .slide-item-wrap:hover .slide-hover-bar,
    .slide-item-wrap:focus-within .slide-hover-bar {
      opacity: 1;
    }

    .slide-mini-btn {
      border: none;
      background: transparent;
      color: #f5f5f7;
      font-size: 0.73rem;
      font-weight: 600;
      padding: 4px 9px;
      border-radius: 7px;
      cursor: pointer;
    }

    .slide-mini-btn:hover {
      background: rgba(255, 255, 255, 0.18);
    }

    .capture-stage {
      padding: 36px 40px;
      border-radius: 18px;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      max-width: 100%;
    }

    .capture-stage.no-backdrop {
      padding: 0 !important;
      border-radius: 0 !important;
      background: transparent !important;
    }

    /* =========================================================================
       7. 右侧独立属性检查器岛 (macOS Inspector Sidebar · 316px)
       ========================================================================= */
    .inspector-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    @media (max-width: 1159px) and (min-width: 821px) {
      .inspector-body {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        align-items: start;
      }
    }

    .insp-section {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .insp-sec-title {
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: var(--text-muted);
      padding: 0 4px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .insp-cat-tabs {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      padding: 2.5px;
      border-radius: 9px;
      background: var(--surface-grouped);
      gap: 2px;
    }

    .cat-tab {
      padding: 4px 2px;
      border-radius: 7px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
      text-align: center;
      white-space: nowrap;
      transition: background-color 0.14s ease, color 0.14s ease;
    }

    .cat-tab:hover {
      color: var(--text-primary);
    }

    .cat-tab.active {
      background: var(--surface-control);
      color: var(--text-primary);
      box-shadow: var(--shadow-seg);
    }

    .theme-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .theme-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 36px;
      padding: 0 10px;
      border-radius: 10px;
      border: 1px solid var(--border-subtle);
      background: var(--surface-grouped);
      color: var(--text-secondary);
      font-size: 0.77rem;
      font-weight: 600;
      cursor: pointer;
      text-align: left;
      min-width: 0;
      transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
    }

    .theme-pill span:last-child {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .theme-pill:hover {
      background: var(--surface-grouped-hover);
      color: var(--text-primary);
    }

    .theme-pill.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent);
    }

    .theme-dot {
      width: 15px;
      height: 15px;
      border-radius: 5px;
      border: 1px solid rgba(128, 128, 128, 0.28);
      flex-shrink: 0;
    }

    .ratio-seg {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      padding: 3px;
      border-radius: 10px;
      background: var(--surface-grouped);
      gap: 2px;
    }

    .ratio-btn {
      padding: 5px 4px;
      border-radius: 7.5px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.74rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.14s ease, color 0.14s ease;
    }

    .ratio-btn:hover { color: var(--text-primary); }

    .ratio-btn.active {
      background: var(--surface-control);
      color: var(--text-primary);
      box-shadow: var(--shadow-seg);
    }

    .ios-group {
      background: var(--surface-grouped);
      border-radius: var(--radius-group);
      padding: 2px 11px;
      display: flex;
      flex-direction: column;
    }

    .ios-row {
      min-height: 38px;
      padding: 6px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.79rem;
      color: var(--text-primary);
    }

    .ios-row + .ios-row {
      border-top: 1px solid var(--border-subtle);
    }

    .ios-row-stack {
      flex-direction: column;
      align-items: stretch;
      gap: 5px;
      padding: 8px 0;
    }

    .ios-row-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.78rem;
    }

    .ios-label {
      color: var(--text-secondary);
      font-weight: 500;
      user-select: none;
    }

    .ios-row label.switch-row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      user-select: none;
    }

    .ios-switch {
      appearance: none;
      -webkit-appearance: none;
      width: 36px;
      height: 20px;
      border-radius: var(--radius-pill);
      background: var(--border-strong);
      position: relative;
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 0.18s ease;
    }

    .ios-switch::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
      transition: transform 0.18s cubic-bezier(0.2, 0.85, 0.32, 1.05);
    }

    .ios-switch:checked {
      background: var(--accent);
    }

    .ios-switch:checked::after {
      transform: translateX(16px);
    }

    .range-val {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--text-primary);
    }

    input[type="range"] {
      width: 100%;
      accent-color: var(--accent);
      cursor: pointer;
      height: 5px;
    }

    .insp-select {
      height: 28px;
      max-width: 168px;
      padding: 0 24px 0 8px;
      border-radius: 7px;
      border: 1px solid var(--border-subtle);
      background-color: var(--surface-island);
      color: var(--text-primary);
      font-size: 0.76rem;
      font-weight: 500;
      cursor: pointer;
      appearance: none;
      -webkit-appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%238e8e93' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 7px center;
    }

    .insp-input {
      height: 28px;
      width: 158px;
      padding: 0 9px;
      border-radius: 7px;
      border: 1px solid var(--border-subtle);
      background: var(--surface-island);
      color: var(--text-primary);
      font-size: 0.76rem;
    }

    .insp-input::placeholder {
      color: var(--text-muted);
      opacity: 0.7;
    }

    /* =========================================================================
       8. 卡片内部核心结构与 14 套卡片主题完整定义 (100% 无损保留)
       ========================================================================= */
    /* 卡片容器核心控制变量 */
    .mc-card {
      width: 660px;
      max-width: 100%;
      border-radius: 16px;
      padding: 32px 36px;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .mc-card[data-padding="compact"] { padding: 22px 24px; }
    .mc-card[data-padding="standard"] { padding: 32px 36px; }
    .mc-card[data-padding="spacious"] { padding: 44px 50px; }

    /* 字体族独立覆盖（MarkShot Pro 特色） */
    .mc-card[data-font-override="sans"] { font-family: var(--font-sans) !important; }
    .mc-card[data-font-override="serif"] { font-family: var(--font-serif) !important; }
    .mc-card[data-font-override="mono"] { font-family: var(--font-mono) !important; }

    /* =========================================================================
       主题专属顶栏装饰（Structural Chrome）与页脚落款
       ========================================================================= */
    .mc-chrome {
      margin-bottom: 18px;
      flex-shrink: 0;
    }

    .mc-window-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .mc-dots {
      display: inline-flex;
      gap: 7px;
      align-items: center;
    }

    .mc-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
    }
    .mc-dot-r { background: #ff5f56; }
    .mc-dot-y { background: #ffbd2e; }
    .mc-dot-g { background: #27c93f; }

    .mc-custom-header-text {
      font-size: 0.78em;
      font-weight: 600;
      opacity: 0.62;
      letter-spacing: 0.04em;
    }

    /* 苹果备忘录专属顶栏 */
    .mc-chrome-notes {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #d97706;
      font-weight: 600;
      font-size: 0.92em;
      padding-bottom: 10px;
      border-bottom: 1px solid rgba(217, 119, 6, 0.16);
    }
    .mc-notes-back {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }
    .mc-notes-more {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1.5px solid #d97706;
      font-size: 0.7em;
      letter-spacing: 1px;
    }

    /* 方格演草本顶部装订线圈孔 */
    .mc-chrome-spiral {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-bottom: 8px;
      border-bottom: 1.5px dashed rgba(59, 130, 246, 0.28);
    }
    .mc-holes-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 6px;
    }
    .mc-hole {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #e2e8f0;
      box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.28);
      border: 1px solid rgba(148, 163, 184, 0.5);
    }
    .mc-spiral-tag {
      align-self: flex-start;
      font-size: 0.72em;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #dc2626;
      background: rgba(254, 226, 226, 0.85);
      border: 1px solid rgba(248, 113, 113, 0.45);
      padding: 1px 8px;
      border-radius: 4px;
    }

    /* 赛博终端命令行顶栏 */
    .mc-chrome-terminal {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: -10px -12px 18px;
      padding: 10px 14px;
      border-radius: 10px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(34, 211, 238, 0.25);
      font-family: var(--font-mono);
    }
    .mc-term-title {
      font-size: 0.78em;
      color: #22d3ee;
      letter-spacing: 0.03em;
    }
    .mc-term-spacer { width: 42px; }

    /* 日系杂志双线刊头 */
    .mc-chrome-magazine {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .mc-mag-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.74em;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    .mc-mag-double-rule {
      height: 5px;
      border-top: 2.2px solid currentColor;
      border-bottom: 1px solid currentColor;
      opacity: 0.85;
    }

    /* 暖陶人文 / 黑金奢雅眉标 */
    .mc-chrome-editorial {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.73em;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--mc-accent);
    }
    .mc-ed-accent-dot {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      background: var(--mc-accent);
      transform: rotate(45deg);
    }

    /* 波普粗野贴纸顶栏 */
    .mc-chrome-brutal {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12px;
      border-bottom: 2.5px solid #111827;
    }
    .mc-chrome-brutal .mc-dot {
      border: 1.5px solid #111827;
      width: 12px;
      height: 12px;
    }
    .mc-brutal-badge {
      background: #fb7185;
      color: #111827;
      border: 2px solid #111827;
      box-shadow: 2px 2px 0 #111827;
      padding: 1px 9px;
      font-size: 0.72em;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    /* 页脚署名与页码栏 */
    .mc-card-footer {
      margin-top: 22px;
      padding-top: 12px;
      border-top: 1px solid var(--mc-rule);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.76em;
      opacity: 0.68;
      flex-shrink: 0;
    }
    .mc-footer-page {
      font-family: var(--font-mono);
      font-weight: 600;
      padding: 1px 9px;
      border-radius: 999px;
      border: 1px solid var(--mc-rule);
      white-space: nowrap;
      flex-shrink: 0;
    }

    /* 卡片正文排版基础规范 */
    .mc-body {
      font-size: 16px;
      line-height: 1.78;
      word-wrap: break-word;
      overflow-wrap: break-word;
      flex: 1;
    }

    .mc-card.poster-math .mc-body {
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      padding: 12px 6px;
    }

    .mc-card.poster-math .mc-math-block {
      font-size: 1.26em;
      margin: 12px 0;
    }

    .mc-body > *:first-child { margin-top: 0 !important; }
    .mc-body > *:last-child { margin-bottom: 0 !important; }

    .mc-body h1, .mc-body h2, .mc-body h3, .mc-body h4 {
      font-weight: 700;
      line-height: 1.35;
      margin: 1.2em 0 0.55em;
      letter-spacing: -0.015em;
    }
    .mc-body h1 { font-size: 1.52em; padding-bottom: 0.28em; border-bottom: 1px solid var(--mc-rule); }
    .mc-body h2 { font-size: 1.28em; padding-bottom: 0.22em; border-bottom: 1px solid var(--mc-rule); }
    .mc-body h3 { font-size: 1.1em; }

    .mc-body p { margin: 0.7em 0; }
    .mc-card.compact-lines .mc-body p { margin: 0.2em 0; }
    .mc-body ul, .mc-body ol { margin: 0.68em 0; padding-left: 1.5em; }
    .mc-body li { margin: 0.3em 0; }
    .mc-body strong { font-weight: 700; color: var(--mc-strong); }

    .mc-body blockquote {
      margin: 0.9em 0;
      padding: 0.58em 1em;
      border-left: 3.5px solid var(--mc-accent);
      background: var(--mc-quote-bg);
      color: var(--mc-quote-text);
      border-radius: 0 8px 8px 0;
    }

    .mc-body code {
      font-family: var(--font-mono);
      font-size: 0.87em;
      padding: 0.15em 0.42em;
      border-radius: 5px;
      background: var(--mc-code-inline-bg);
      color: var(--mc-code-inline-fg);
    }

    .mc-body pre {
      margin: 0.95em 0;
      padding: 14px 16px;
      border-radius: 10px;
      background: var(--mc-pre-bg);
      border: 1px solid var(--mc-pre-border);
      overflow-x: auto;
      line-height: 1.55;
    }

    .mc-body pre code {
      padding: 0;
      background: transparent;
      color: var(--mc-pre-fg);
      font-size: 0.85em;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .mc-body hr {
      border: none;
      border-top: 1px solid var(--mc-rule);
      margin: 1.25em 0;
    }

    .mc-body table {
      width: 100%;
      border-collapse: collapse;
      margin: 1em 0;
      font-size: 0.91em;
    }

    .mc-body th, .mc-body td {
      padding: 8px 12px;
      border: 1px solid var(--mc-table-border);
      text-align: left;
    }

    .mc-body th {
      background: var(--mc-table-head-bg);
      font-weight: 700;
      color: var(--mc-strong);
    }

    .mc-body tr:nth-child(even) td {
      background: var(--mc-table-stripe);
    }

    .mc-math-block {
      margin: 1em 0;
      text-align: center;
      overflow: visible;
    }
    .mc-math-block .katex-display { margin: 0; }
    .mc-math-inline .katex { font-size: 1.05em; }

    /* =========================================================================
       14 套卡片主题完整配色与材质定义
       ========================================================================= */

    /* 1. 极简纯白 */
    .mc-card[data-card-theme="minimal-light"] {
      background: #ffffff;
      color: #1e293b;
      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12), 0 1px 3px rgba(15, 23, 42, 0.06);
      border: 1px solid rgba(226, 232, 240, 0.9);
      --mc-strong: #0f172a;
      --mc-accent: #2563eb;
      --mc-rule: #e2e8f0;
      --mc-quote-bg: #f8fafc;
      --mc-quote-text: #475569;
      --mc-code-inline-bg: #f1f5f9;
      --mc-code-inline-fg: #0f172a;
      --mc-pre-bg: #f8fafc;
      --mc-pre-border: #e2e8f0;
      --mc-pre-fg: #1e293b;
      --mc-table-border: #e2e8f0;
      --mc-table-head-bg: #f8fafc;
      --mc-table-stripe: rgba(248, 250, 252, 0.6);
    }

    /* 2. 暖陶人文 (Anthropic / Claude Editorial) */
    .mc-card[data-card-theme="claude-editorial"] {
      background: #faf9f5;
      color: #1f1e1d;
      box-shadow: 0 20px 46px rgba(41, 37, 36, 0.12);
      border: 1px solid #e6e2d6;
      border-top: 4px solid #d97757;
      --mc-strong: #141413;
      --mc-accent: #d97757;
      --mc-rule: #e5e0d3;
      --mc-quote-bg: rgba(217, 119, 87, 0.08);
      --mc-quote-text: #57433a;
      --mc-code-inline-bg: #efeae0;
      --mc-code-inline-fg: #b84a27;
      --mc-pre-bg: #f2efe7;
      --mc-pre-border: #e2ddd1;
      --mc-pre-fg: #292524;
      --mc-table-border: #e2ddd1;
      --mc-table-head-bg: #f2efe7;
      --mc-table-stripe: rgba(242, 239, 231, 0.5);
    }
    .mc-card[data-card-theme="claude-editorial"] h1,
    .mc-card[data-card-theme="claude-editorial"] h2 {
      font-family: var(--font-serif);
    }

    /* 3. 学术论文 (Academic Paper + LaTeX 三线表) */
    .mc-card[data-card-theme="academic-paper"] {
      background: #fcfbf7;
      color: #1c1917;
      font-family: var(--font-serif);
      box-shadow: 0 18px 42px rgba(28, 25, 23, 0.12);
      border: 1px solid #e7e2d5;
      border-radius: 8px;
      --mc-strong: #0c0a09;
      --mc-accent: #78350f;
      --mc-rule: #d6d0c4;
      --mc-quote-bg: #f5f2ea;
      --mc-quote-text: #44403c;
      --mc-code-inline-bg: #f0ece1;
      --mc-code-inline-fg: #7c2d12;
      --mc-pre-bg: #f5f2ea;
      --mc-pre-border: #e2dccd;
      --mc-pre-fg: #292524;
      --mc-table-border: transparent;
      --mc-table-head-bg: transparent;
      --mc-table-stripe: transparent;
    }
    .mc-card[data-card-theme="academic-paper"] table {
      border-top: 2px solid #1c1917;
      border-bottom: 2px solid #1c1917;
    }
    .mc-card[data-card-theme="academic-paper"] thead tr {
      border-bottom: 1.2px solid #292524;
    }
    .mc-card[data-card-theme="academic-paper"] th,
    .mc-card[data-card-theme="academic-paper"] td {
      border: none;
      padding: 7px 12px;
    }

    /* 4. 日系杂志社论 (JP Magazine) */
    .mc-card[data-card-theme="jp-magazine"] {
      background: #ffffff;
      color: #18181b;
      border-radius: 4px;
      box-shadow: 0 22px 48px rgba(24, 24, 27, 0.12);
      border: 1px solid #d4d4d8;
      --mc-strong: #09090b;
      --mc-accent: #18181b;
      --mc-rule: #e4e4e7;
      --mc-quote-bg: #fafafa;
      --mc-quote-text: #3f3f46;
      --mc-code-inline-bg: #f4f4f5;
      --mc-code-inline-fg: #18181b;
      --mc-pre-bg: #fafafa;
      --mc-pre-border: #e4e4e7;
      --mc-pre-fg: #18181b;
      --mc-table-border: #d4d4d8;
      --mc-table-head-bg: #f4f4f5;
      --mc-table-stripe: transparent;
    }
    .mc-card[data-card-theme="jp-magazine"] h1,
    .mc-card[data-card-theme="jp-magazine"] h2 {
      font-family: var(--font-serif);
      letter-spacing: 0.01em;
      border-bottom: none;
    }

    /* 5. 方格演草本 (Grid Notebook + 荧光笔高亮标题) */
    .mc-card[data-card-theme="grid-notebook"] {
      background-color: #fcfdff;
      background-image:
        linear-gradient(to right, rgba(59, 130, 246, 0.09) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(59, 130, 246, 0.09) 1px, transparent 1px);
      background-size: 22px 22px;
      color: #1e293b;
      border-radius: 14px;
      box-shadow: 0 18px 42px rgba(30, 58, 138, 0.12);
      border: 1px solid #bfdbfe;
      --mc-strong: #0f172a;
      --mc-accent: #2563eb;
      --mc-rule: rgba(59, 130, 246, 0.22);
      --mc-quote-bg: rgba(254, 249, 195, 0.72);
      --mc-quote-text: #334155;
      --mc-code-inline-bg: rgba(219, 234, 254, 0.7);
      --mc-code-inline-fg: #1d4ed8;
      --mc-pre-bg: rgba(248, 250, 252, 0.94);
      --mc-pre-border: #bfdbfe;
      --mc-pre-fg: #1e293b;
      --mc-table-border: #bfdbfe;
      --mc-table-head-bg: rgba(219, 234, 254, 0.55);
      --mc-table-stripe: rgba(239, 246, 255, 0.5);
    }
    .mc-card[data-card-theme="grid-notebook"] .mc-body h1,
    .mc-card[data-card-theme="grid-notebook"] .mc-body h2 {
      display: inline-block;
      border-bottom: none;
      padding: 0 4px;
      background: linear-gradient(transparent 58%, rgba(253, 224, 71, 0.72) 58%);
    }

    /* 6. 苹果备忘录 (Apple Notes) */
    .mc-card[data-card-theme="apple-notes"] {
      background: #fffdf9;
      color: #1c1c1e;
      border-radius: 18px;
      box-shadow: 0 20px 46px rgba(28, 25, 23, 0.12);
      border: 1px solid #ece7df;
      --mc-strong: #000000;
      --mc-accent: #eab308;
      --mc-rule: #efeae1;
      --mc-quote-bg: rgba(234, 179, 8, 0.09);
      --mc-quote-text: #57534e;
      --mc-code-inline-bg: #f4f1ea;
      --mc-code-inline-fg: #b45309;
      --mc-pre-bg: #f7f4ee;
      --mc-pre-border: #ebe5da;
      --mc-pre-fg: #292524;
      --mc-table-border: #e7e2d8;
      --mc-table-head-bg: #faf6ee;
      --mc-table-stripe: transparent;
    }

    /* 7. 温润笔记 (Warm Notion) */
    .mc-card[data-card-theme="warm-notion"] {
      background: #f7f6f3;
      color: #37352f;
      border-radius: 12px;
      box-shadow: 0 16px 38px rgba(55, 53, 47, 0.11);
      border: 1px solid #e6e4de;
      --mc-strong: #191919;
      --mc-accent: #37352f;
      --mc-rule: #e3e2de;
      --mc-quote-bg: transparent;
      --mc-quote-text: #37352f;
      --mc-code-inline-bg: rgba(135, 131, 120, 0.15);
      --mc-code-inline-fg: #eb5757;
      --mc-pre-bg: #efeee9;
      --mc-pre-border: #e3e1da;
      --mc-pre-fg: #2f2e29;
      --mc-table-border: #dfddd6;
      --mc-table-head-bg: #efeee9;
      --mc-table-stripe: transparent;
    }

    /* 8. 复古羊皮纸 (Vintage Parchment) */
    .mc-card[data-card-theme="vintage-parchment"] {
      background: linear-gradient(165deg, #f8f0dc 0%, #f1e4c6 100%);
      color: #3b2a1a;
      font-family: var(--font-serif);
      border-radius: 12px;
      box-shadow: 0 20px 50px rgba(42, 27, 14, 0.32), inset 0 0 32px rgba(168, 132, 82, 0.12);
      border: 1px solid #d5be95;
      --mc-strong: #24170b;
      --mc-accent: #9a5b25;
      --mc-rule: #d5be95;
      --mc-quote-bg: rgba(154, 91, 37, 0.08);
      --mc-quote-text: #543b24;
      --mc-code-inline-bg: rgba(138, 98, 54, 0.14);
      --mc-code-inline-fg: #7c2d12;
      --mc-pre-bg: rgba(235, 220, 188, 0.7);
      --mc-pre-border: #d5be95;
      --mc-pre-fg: #3b2a1a;
      --mc-table-border: #cbb389;
      --mc-table-head-bg: rgba(154, 91, 37, 0.1);
      --mc-table-stripe: rgba(154, 91, 37, 0.04);
    }

    /* 9. 波普新粗野 (Pop Neo-Brutalism) */
    .mc-card[data-card-theme="pop-brutalism"] {
      background: #fffef9;
      color: #111827;
      border-radius: 14px;
      border: 3px solid #111827;
      box-shadow: 8px 8px 0px #111827;
      --mc-strong: #000000;
      --mc-accent: #111827;
      --mc-rule: #111827;
      --mc-quote-bg: #dbeafe;
      --mc-quote-text: #111827;
      --mc-code-inline-bg: #fce7f3;
      --mc-code-inline-fg: #9d174d;
      --mc-pre-bg: #f3f4f6;
      --mc-pre-border: #111827;
      --mc-pre-fg: #111827;
      --mc-table-border: #111827;
      --mc-table-head-bg: #fde047;
      --mc-table-stripe: rgba(254, 240, 138, 0.25);
    }
    .mc-card[data-card-theme="pop-brutalism"] .mc-body h1,
    .mc-card[data-card-theme="pop-brutalism"] .mc-body h2 {
      display: inline-block;
      background: #fde047;
      border: 2px solid #111827;
      box-shadow: 3px 3px 0 #111827;
      padding: 3px 12px;
      border-radius: 6px;
    }
    .mc-card[data-card-theme="pop-brutalism"] .mc-body blockquote {
      border: 2px solid #111827;
      border-left-width: 6px;
      border-radius: 8px;
    }

    /* 10. 弥散极光 (Aurora Glass) */
    .mc-card[data-card-theme="aurora-glass"] {
      background: rgba(255, 255, 255, 0.94);
      color: #1e1b4b;
      border-radius: 20px;
      box-shadow: 0 25px 60px rgba(30, 27, 75, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.65);
      --mc-strong: #0f172a;
      --mc-accent: #7c3aed;
      --mc-rule: rgba(139, 92, 246, 0.2);
      --mc-quote-bg: rgba(124, 58, 237, 0.07);
      --mc-quote-text: #4c1d95;
      --mc-code-inline-bg: rgba(99, 102, 241, 0.12);
      --mc-code-inline-fg: #4338ca;
      --mc-pre-bg: #f8fafc;
      --mc-pre-border: rgba(139, 92, 246, 0.22);
      --mc-pre-fg: #1e293b;
      --mc-table-border: rgba(139, 92, 246, 0.2);
      --mc-table-head-bg: rgba(124, 58, 237, 0.08);
      --mc-table-stripe: rgba(124, 58, 237, 0.03);
    }

    /* 11. 青野森系 (Forest Mint) */
    .mc-card[data-card-theme="forest-mint"] {
      background: #f8faf9;
      color: #14362b;
      border-radius: 18px;
      box-shadow: 0 22px 48px rgba(6, 78, 59, 0.16);
      border: 1px solid #a7f3d0;
      --mc-strong: #064e3b;
      --mc-accent: #059669;
      --mc-rule: #d1fae5;
      --mc-quote-bg: rgba(16, 185, 129, 0.09);
      --mc-quote-text: #065f46;
      --mc-code-inline-bg: #d1fae5;
      --mc-code-inline-fg: #047857;
      --mc-pre-bg: #effdf5;
      --mc-pre-border: #a7f3d0;
      --mc-pre-fg: #064e3b;
      --mc-table-border: #a7f3d0;
      --mc-table-head-bg: #d1fae5;
      --mc-table-stripe: rgba(209, 250, 229, 0.35);
    }

    /* 12. 深邃极客 (Geek Dark) */
    .mc-card[data-card-theme="geek-dark"] {
      background: #0d1117;
      color: #e6edf3;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      border: 1px solid rgba(148, 163, 184, 0.2);
      --mc-strong: #ffffff;
      --mc-accent: #58a6ff;
      --mc-rule: #21262d;
      --mc-quote-bg: rgba(56, 139, 253, 0.1);
      --mc-quote-text: #a5d6ff;
      --mc-code-inline-bg: rgba(110, 118, 129, 0.28);
      --mc-code-inline-fg: #79c0ff;
      --mc-pre-bg: #161b22;
      --mc-pre-border: #30363d;
      --mc-pre-fg: #e6edf3;
      --mc-table-border: #30363d;
      --mc-table-head-bg: #161b22;
      --mc-table-stripe: rgba(22, 27, 34, 0.55);
    }

    /* 13. 赛博终端 (Cyber Terminal) */
    .mc-card[data-card-theme="cyber-terminal"] {
      background-color: #060913;
      background-image: radial-gradient(rgba(34, 211, 238, 0.12) 1px, transparent 1px);
      background-size: 20px 20px;
      color: #e2e8f0;
      border-radius: 14px;
      border: 1.5px solid rgba(34, 211, 238, 0.45);
      box-shadow: 0 0 32px rgba(34, 211, 238, 0.18), 0 20px 50px rgba(0, 0, 0, 0.65);
      --mc-strong: #67e8f9;
      --mc-accent: #22d3ee;
      --mc-rule: rgba(34, 211, 238, 0.22);
      --mc-quote-bg: rgba(34, 211, 238, 0.08);
      --mc-quote-text: #a5f3fc;
      --mc-code-inline-bg: rgba(168, 85, 247, 0.22);
      --mc-code-inline-fg: #e879f9;
      --mc-pre-bg: rgba(15, 23, 42, 0.92);
      --mc-pre-border: rgba(34, 211, 238, 0.3);
      --mc-pre-fg: #e2e8f0;
      --mc-table-border: rgba(34, 211, 238, 0.28);
      --mc-table-head-bg: rgba(34, 211, 238, 0.14);
      --mc-table-stripe: rgba(15, 23, 42, 0.5);
    }

    /* 14. 黑金奢雅 (Obsidian Gold) */
    .mc-card[data-card-theme="obsidian-gold"] {
      background: #141413;
      color: #ede8dc;
      border-radius: 14px;
      border: 1px solid rgba(212, 175, 55, 0.42);
      box-shadow: 0 24px 55px rgba(0, 0, 0, 0.62);
      --mc-strong: #f6d878;
      --mc-accent: #d4af37;
      --mc-rule: rgba(212, 175, 55, 0.25);
      --mc-quote-bg: rgba(212, 175, 55, 0.08);
      --mc-quote-text: #e6d8b5;
      --mc-code-inline-bg: rgba(212, 175, 55, 0.14);
      --mc-code-inline-fg: #f6d878;
      --mc-pre-bg: #1c1b19;
      --mc-pre-border: rgba(212, 175, 55, 0.28);
      --mc-pre-fg: #ede8dc;
      --mc-table-border: rgba(212, 175, 55, 0.28);
      --mc-table-head-bg: rgba(212, 175, 55, 0.12);
      --mc-table-stripe: rgba(255, 255, 255, 0.02);
    }

    /* =========================================================================
       代码块独立主题覆盖（吸收 MarkShot Pro：支持在亮色卡片中嵌 Atom One Dark 代码块）
       ========================================================================= */
    .mc-card .hljs-comment, .mc-card .hljs-quote { color: #6a737d; font-style: italic; }
    .mc-card .hljs-keyword, .mc-card .hljs-selector-tag { color: #d73a49; font-weight: 600; }
    .mc-card .hljs-string, .mc-card .hljs-attr { color: #032f62; }
    .mc-card .hljs-number, .mc-card .hljs-literal, .mc-card .hljs-variable { color: #005cc5; }
    .mc-card .hljs-title, .mc-card .hljs-section, .mc-card .hljs-built_in { color: #6f42c1; }

    /* 暗色系卡片默认深色代码高亮 */
    .mc-card[data-card-theme="geek-dark"] .hljs-comment,
    .mc-card[data-card-theme="cyber-terminal"] .hljs-comment,
    .mc-card[data-card-theme="obsidian-gold"] .hljs-comment { color: #8b949e; }
    .mc-card[data-card-theme="geek-dark"] .hljs-keyword,
    .mc-card[data-card-theme="cyber-terminal"] .hljs-keyword,
    .mc-card[data-card-theme="obsidian-gold"] .hljs-keyword { color: #ff7b72; }
    .mc-card[data-card-theme="geek-dark"] .hljs-string,
    .mc-card[data-card-theme="cyber-terminal"] .hljs-string,
    .mc-card[data-card-theme="obsidian-gold"] .hljs-string { color: #a5d6ff; }
    .mc-card[data-card-theme="geek-dark"] .hljs-number,
    .mc-card[data-card-theme="cyber-terminal"] .hljs-number,
    .mc-card[data-card-theme="obsidian-gold"] .hljs-number { color: #79c0ff; }
    .mc-card[data-card-theme="geek-dark"] .hljs-title,
    .mc-card[data-card-theme="cyber-terminal"] .hljs-title,
    .mc-card[data-card-theme="obsidian-gold"] .hljs-title,
    .mc-card[data-card-theme="geek-dark"] .hljs-built_in,
    .mc-card[data-card-theme="cyber-terminal"] .hljs-built_in,
    .mc-card[data-card-theme="obsidian-gold"] .hljs-built_in { color: #d2a8ff; }

    /* 显式强制 Atom One Dark 代码块（MarkShot Pro 招牌风格） */
    .mc-card[data-code-theme="one-dark"] pre {
      background: #282c34 !important;
      border-color: #181a1f !important;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
    }
    .mc-card[data-code-theme="one-dark"] pre code { color: #abb2bf !important; }
    .mc-card[data-code-theme="one-dark"] .hljs-comment,
    .mc-card[data-code-theme="one-dark"] .hljs-quote { color: #7f848e !important; }
    .mc-card[data-code-theme="one-dark"] .hljs-keyword,
    .mc-card[data-code-theme="one-dark"] .hljs-selector-tag { color: #c678dd !important; }
    .mc-card[data-code-theme="one-dark"] .hljs-string,
    .mc-card[data-code-theme="one-dark"] .hljs-attr { color: #98c379 !important; }
    .mc-card[data-code-theme="one-dark"] .hljs-number,
    .mc-card[data-code-theme="one-dark"] .hljs-literal { color: #d19a66 !important; }
    .mc-card[data-code-theme="one-dark"] .hljs-title,
    .mc-card[data-code-theme="one-dark"] .hljs-built_in { color: #61afef !important; }

    /* 显式强制 GitHub Light 代码块 */
    .mc-card[data-code-theme="github-light"] pre {
      background: #f6f8fa !important;
      border-color: #d0d7de !important;
    }
    .mc-card[data-code-theme="github-light"] pre code { color: #24292f !important; }
    .mc-card[data-code-theme="github-light"] .hljs-comment { color: #6e7781 !important; }
    .mc-card[data-code-theme="github-light"] .hljs-keyword { color: #cf222e !important; }
    .mc-card[data-code-theme="github-light"] .hljs-string { color: #0a3069 !important; }
    .mc-card[data-code-theme="github-light"] .hljs-number { color: #0550ae !important; }
    .mc-card[data-code-theme="github-light"] .hljs-title { color: #8250df !important; }


    /* =========================================================================
       9. 顶部轻量胶囊通知 (Toast)
       ========================================================================= */
    .toast {
      position: fixed;
      top: 74px;
      left: 50%;
      transform: translateX(-50%) translateY(-14px);
      background: var(--surface-island);
      color: var(--text-primary);
      border: 1px solid var(--border-strong);
      padding: 8px 16px;
      border-radius: var(--radius-pill);
      font-size: 0.82rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: var(--shadow-toast);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 1000;
    }

    .toast .icon { color: var(--success); }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  </style>
</head>
<body>

  <div id="toast" class="toast" role="status" aria-live="polite">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
    <span id="toastText">操作成功</span>
  </div>

  <!-- 顶部悬浮 Bento 导航岛 -->
  <header class="topbar">
    <div class="brand">
      <svg class="brand-logo" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="15" fill="#1d1d1f"/>
        <rect x="2" y="2" width="60" height="60" rx="13" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
        <path d="M21 22 L32 13 L43 22" fill="none" stroke="#0a84ff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20 30 H42 L20 49 H43" fill="none" stroke="#f5f5f7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <h1 class="brand-title">MathClean</h1>
      <span class="brand-sep" aria-hidden="true">/</span>
      <span class="brand-tagline">AI 公式乱码清洗与多主题卡片工坊</span>
    </div>

    <!-- 中央 macOS 三段模式切换器 -->
    <div class="seg-control" role="tablist" aria-label="工作台输出模式">
      <button id="tabPlainMode" type="button" class="seg-btn active" role="tab" aria-selected="true">
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
        纯文本清洗
      </button>
      <button id="tabFormulaMode" type="button" class="seg-btn" role="tab" aria-selected="false">
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10l-5 5 5 5H4"/><path d="M17 13l4 4m0-4-4 4"/></svg>
        纯净公式图 (贴PPT)
      </button>
      <button id="tabCardMode" type="button" class="seg-btn" role="tab" aria-selected="false">
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2.5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>
        精美知识卡片
      </button>
    </div>

    <!-- 右侧全局辅助操作 -->
    <div class="topbar-right">
      <select id="sampleSelector" class="bento-select" aria-label="载入演示样例">
        <option value="">载入样例…</option>
        <option value="benchmark">样例 1：网页复制重影乱码还原</option>
        <option value="purePptFormula">样例 2：纯净无框公式贴片 (贴PPT)</option>
        <option value="cardShowcase">样例 3：论文多公式 + 代码 + 三线表</option>
        <option value="multiCarousel">样例 4：小红书多页卡片 (--- 拆分)</option>
        <option value="posterFormula">样例 5：ELBO 变分下界核心公式</option>
        <option value="advanced">样例 6：分式、上下标与根式乱码</option>
      </select>

      <button id="btnPasteClean" type="button" class="btn" title="读取系统剪贴板并自动转换">
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="8" height="4" x="8" y="2" rx="1"/>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
        </svg>
        <span class="topbar-paste-text">粘贴转换</span>
      </button>

      <button id="btnTheme" type="button" class="icon-btn" title="切换亮色 / 暗色外观" aria-label="切换网站亮暗外观">
        <svg class="icon icon-sun" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
        </svg>
        <svg class="icon icon-moon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
        </svg>
      </button>

      <a id="linkGitHub" class="icon-btn" href="https://github.com/Rooneyxu/ai-math-cleaner" target="_blank" rel="noopener noreferrer" title="GitHub 开源源码 · 欢迎点 Star / 反馈问题" aria-label="访问 MathClean GitHub 仓库">
        <svg class="icon icon-fill" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
        </svg>
      </a>
    </div>
  </header>

  <!-- Bento 模块化主工作台 -->
  <main id="workspace" class="workspace" data-mode="plain">

    <!-- 左岛：统一源文本输入编辑器 -->
    <section id="inputIsland" class="bento-island input-island" aria-label="源文本输入区">
      <div class="island-head">
        <div class="island-title-group">
          <span class="island-title">输入源文本</span>
          <span class="island-sub-pill">乱码 / Markdown / LaTeX</span>
        </div>
        <div class="island-actions">
          <button id="btnClear" type="button" class="btn btn-ghost-danger" title="清空输入与输出内容">
            <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            </svg>
            清空
          </button>
        </div>
      </div>

      <!-- 公式局部重点高亮上色条（处于纯净公式图 / 精美卡片模式时显示） -->
      <div id="colorHighlightBar" class="color-hl-bar">
        <span>框选公式子串一键上色（适合 PPT 讲重点）</span>
        <div class="hl-swatches">
          <button type="button" class="hl-dot-btn" data-hl-color="#e11d48" style="background:#e11d48;" title="将选中公式标为学术绯红" aria-label="学术绯红"></button>
          <button type="button" class="hl-dot-btn" data-hl-color="#2563eb" style="background:#2563eb;" title="将选中公式标为科技深蓝" aria-label="科技深蓝"></button>
          <button type="button" class="hl-dot-btn" data-hl-color="#059669" style="background:#059669;" title="将选中公式标为翡翠森绿" aria-label="翡翠森绿"></button>
          <button type="button" class="hl-dot-btn" data-hl-color="#d97706" style="background:#d97706;" title="将选中公式标为琥珀暖橙" aria-label="琥珀暖橙"></button>
          <button type="button" class="hl-dot-btn" data-hl-color="#7c3aed" style="background:#7c3aed;" title="将选中公式标为暮光紫" aria-label="暮光紫"></button>
          <button type="button" id="btnClearHighlight" class="hl-clear-btn" title="清除选中区域（或全文）的 \\textcolor 颜色标记">清除上色</button>
        </div>
      </div>

      <textarea
        id="inputArea"
        spellcheck="false"
        placeholder="在此输入或按 Ctrl+V 粘贴：&#10;1. 从 ChatGPT / Claude / Gemini / DeepSeek 网页复制的公式重影乱码&#10;2. 含 $...$ / $$...$$ 公式、表格、代码块的 Markdown（独立一行 --- 可拆分为多张卡片）&#10;3. 单条裸 LaTeX 公式，一键生成贴入 PPT 的无水印高清图片或 SVG"
      ></textarea>

      <div class="island-foot">
        <span id="inputMeta">0 行 · 0 字符</span>
        <span class="foot-privacy">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          本地零上传 · 全局 Ctrl+V
        </span>
      </div>
    </section>

    <!-- 中岛：上下文双视图核心面板 (纯文本结果 ↔ 纯净卡片画布) -->
    <section id="outputIsland" class="bento-island output-island" aria-label="转换结果与卡片画布">

      <!-- 视图 A：纯文本 Unicode 模式 -->
      <div id="plainViewWrap" class="plain-view-wrap">
        <div class="island-head">
          <div class="island-title-group">
            <span id="plainStatusDot" class="status-dot" aria-hidden="true"></span>
            <span class="island-title">干净纯文本</span>
            <span id="channelBadge" class="island-sub-pill">等待输入</span>
          </div>

          <div class="island-actions">
            <button id="btnCopyText" type="button" class="btn btn-primary" title="复制清洗后的纯文本 Unicode">
              <svg id="iconCopyDefault" class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="14" height="14" x="8" y="8" rx="2"/>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
              </svg>
              <svg id="iconCopyDone" class="icon icon-sm" viewBox="0 0 24 24" style="display:none;" aria-hidden="true">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
              <span id="btnCopyLabel">复制纯文本</span>
            </button>
          </div>
        </div>

        <!-- 纯文本专属内嵌格式偏好条 -->
        <div id="plainPrefsGroup" class="plain-prefs-bar">
          <div class="plain-checks">
            <label class="check-label" title="粘贴后自动将干净纯文本写回系统剪贴板">
              <input type="checkbox" id="optAutoCopy" checked />
              粘贴自动复制
            </label>
            <label class="check-label" title="清除段落之间的空白行，使粘贴进 PPT / Word / 微信更紧凑">
              <input type="checkbox" id="optRemoveEmptyLines" />
              去除空行
            </label>
            <label class="check-label" title="智能清除中英文/公式交界、汉字间、全角标点及运算符两侧空格，精准保留英文单词间必要单空格">
              <input type="checkbox" id="optRemoveSpaces" />
              去除空格
            </label>
            <label class="check-label" title="从网页直接复制时，优先解析原始 KaTeX / MathJax 结构">
              <input type="checkbox" id="optPreferHtml" checked />
              富文本优先
            </label>
          </div>

          <div class="plain-selects">
            <label class="inline-select-label">
              上下标
              <select id="optSubscript" class="bento-select bento-select-sm">
                <option value="smart">默认混合 (z_ctx / x₁)</option>
                <option value="unicode">Unicode 真上下标 (s₁ʳᵉᵃˡ / xᵢ)</option>
                <option value="rich">富文本真上下标 (Word / PPT)</option>
                <option value="underscore">纯符号模式 (x_1 / x^2)</option>
              </select>
            </label>
            <label class="inline-select-label">
              间距
              <select id="optSpacing" class="bento-select bento-select-sm">
                <option value="spaced">标准空格 (a = b)</option>
                <option value="compact">紧凑无空 (a=b)</option>
              </select>
            </label>
          </div>
        </div>

        <textarea
          id="outputArea"
          readonly
          spellcheck="false"
          placeholder="清洗后的高可读性纯文本 Unicode 将实时显示在这里（可直接粘贴至 Word / PPT 文本框 / 微信 / 飞书）…"
        ></textarea>

        <div
          id="outputRichArea"
          class="output-rich-area"
          style="display:none;"
          data-placeholder="富文本真上下标（含原生 <sub> / <sup> 标签）将实时渲染在这里，点击右上角复制即可直接粘贴进 Word / PPT / 飞书 / Notion…"
        ></div>

        <div class="island-foot">
          <span id="outputMeta">0 行 · 0 字符</span>
          <div class="foot-stats">
            <span>清理隐形符 <strong id="statInvisible">0</strong></span>
            <span>还原斜体 <strong id="statMathItalic">0</strong></span>
            <span>缝合断行 <strong id="statMergedLines">0</strong></span>
          </div>
        </div>
      </div>

      <!-- 视图 M：纯净公式图 (贴PPT) · 一式一图 + Word MathML + 6种 LaTeX 工坊 -->
      <div id="formulaStudioWrap" class="formula-studio-wrap">
        <div class="island-head">
          <div class="island-title-group">
            <span id="formulaStatusDot" class="status-dot" aria-hidden="true"></span>
            <span class="island-title">纯净无框公式贴片</span>
            <span id="formulaCountBadge" class="island-sub-pill">等待输入</span>
          </div>

          <div class="island-actions">
            <select id="optFormulaScale" class="bento-select bento-select-sm" aria-label="选择纯净公式导出规格">
              <option value="png-4">PNG 4x 投影超清</option>
              <option value="png-3">PNG 3x 印刷高清</option>
              <option value="svg">SVG 无损矢量</option>
            </select>

            <button id="btnDownloadAllFormulas" type="button" class="btn btn-primary" title="导出纯净无框公式图片">
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span id="downloadAllFormulasLabel">下载公式图</span>
            </button>
          </div>
        </div>

        <div class="formula-prefs-bar">
          <div class="f-pref-group">
            <span>底色</span>
            <div id="formulaBgSeg" class="mini-seg" role="group" aria-label="纯净公式背景">
              <button type="button" class="mini-seg-btn active" data-fbg="white">纯白底</button>
              <button type="button" class="mini-seg-btn" data-fbg="transparent">全透明底</button>
            </div>

            <span>字色</span>
            <div id="formulaColorSeg" class="hl-swatches" role="group" aria-label="纯净公式文字颜色">
              <button type="button" class="fg-color-dot active" data-ffg="#000000" style="background:#000000;" title="经典纯黑（适合白底 / 浅色 PPT）" aria-label="经典纯黑"></button>
              <button type="button" class="fg-color-dot" data-ffg="#1e293b" style="background:#1e293b;" title="柔和深石板灰" aria-label="柔和深石板灰"></button>
              <button type="button" class="fg-color-dot" data-ffg="#ffffff" style="background:#ffffff;" title="纯白字（配合全透明底贴入深蓝/纯黑 PPT）" aria-label="纯白字"></button>
            </div>

            <label class="inline-select-label">
              字号
              <select id="optFormulaFontSize" class="bento-select bento-select-sm">
                <option value="20">紧凑 20px</option>
                <option value="24" selected>标准 24px</option>
                <option value="30">大号 30px</option>
                <option value="38">特大 38px</option>
              </select>
            </label>

            <label class="inline-select-label">
              裁切
              <select id="optFormulaPadding" class="bento-select bento-select-sm">
                <option value="tight" selected>紧贴边缘</option>
                <option value="normal">适度留白</option>
              </select>
            </label>
          </div>

          <div class="f-pref-group">
            <label class="inline-select-label" title="点击下方『复制 LaTeX』按钮时使用的外层包裹格式">
              LaTeX 格式
              <select id="optLatexFormat" class="bento-select bento-select-sm">
                <option value="raw">无特殊附加</option>
                <option value="inline-dollar">$ ... $ 格式</option>
                <option value="display-dollar" selected>$$ ... $$ 格式</option>
                <option value="inline-paren">\( ... \) 格式</option>
                <option value="display-bracket">\[ ... \] 格式</option>
                <option value="equation">\begin{equation} ... \end{equation} 格式</option>
              </select>
            </label>

            <label class="check-label" title="粘贴整篇长文时，勾选后仅提取块级主公式，过滤单字母行内符号">
              <input type="checkbox" id="optOnlyBlockFormula" />
              仅大公式
            </label>
          </div>
        </div>

        <div id="formulaListViewport" class="formula-list-viewport">
          <div id="formulaEmptyHint" class="card-empty-card">
            <div class="empty-icon-box" aria-hidden="true">
              <svg class="icon" viewBox="0 0 24 24"><path d="M4 7h10l-5 5 5 5H4"/><path d="M17 13l4 4m0-4-4 4"/></svg>
            </div>
            <h3>一式一图 · 紧贴裁切纯净公式 &amp; Word 原生公式直通车</h3>
            <p>粘贴单条公式或整段 AI 推导，自动提取每条公式生成零外框、零阴影的 4x 超清公式图，并支持一键复制为 Word 可编辑公式 (MathML) 与 6 种 LaTeX 格式。</p>
            <div class="empty-quick-actions">
              <button type="button" class="btn" data-quick-sample="purePptFormula">体验单条纯净公式 (贴PPT)</button>
              <button type="button" class="btn" data-quick-sample="cardShowcase">体验论文多公式自动拆图</button>
            </div>
          </div>

          <div id="formulaItemsList" class="formula-items-list" style="display:none;"></div>
        </div>
      </div>

      <!-- 视图 B：无干扰柔和卡片大画布 -->
      <div id="cardStudioWrap" class="card-studio-wrap">
        <div class="island-head">
          <div class="island-title-group">
            <span id="cardStatusDot" class="status-dot" aria-hidden="true"></span>
            <span class="island-title">卡片画布预览</span>
            <span id="cardChannelBadge" class="island-sub-pill">等待输入</span>
          </div>

          <div class="island-actions">
            <select id="optExportFormat" class="bento-select bento-select-sm" aria-label="选择图片导出格式">
              <option value="png-2">PNG 2x 高清</option>
              <option value="png-3">PNG 3x 印刷超清</option>
              <option value="svg">SVG 无损矢量</option>
            </select>

            <button id="btnCopyCardImg" type="button" class="btn" title="复制首张高清卡片到剪贴板，可直接 Ctrl+V 粘贴到微信 / PPT">
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="14" height="14" x="8" y="8" rx="2"/>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
              </svg>
              <span id="copyCardImgLabel">复制图片</span>
            </button>

            <button id="btnDownloadCard" type="button" class="btn btn-primary" title="导出无水印高清图片">
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span id="downloadCardLabel">下载图片</span>
            </button>

            <span class="header-divider" aria-hidden="true"></span>

            <button id="btnToggleInspector" type="button" class="icon-btn active-toggle" title="展开或收起右侧属性检查器" aria-label="展开或收起右侧属性检查器" aria-expanded="true">
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="18" height="18" x="3" y="3" rx="2.5"/>
                <line x1="15" y1="3" x2="15" y2="21"/>
              </svg>
            </button>
          </div>
        </div>

        <div id="cardViewport" class="card-viewport">
          <div id="cardEmptyHint" class="card-empty-card">
            <div class="empty-icon-box" aria-hidden="true">
              <svg class="icon" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2.5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>
            </div>
            <h3>实时渲染高颜值数学公式卡片</h3>
            <p>在左侧粘贴网页公式乱码、Markdown 或 LaTeX，右侧属性栏可自由切换 14 套精致主题并导出无水印 PNG / SVG。</p>
            <div class="empty-quick-actions">
              <button type="button" class="btn" data-quick-sample="cardShowcase">体验论文公式卡片</button>
              <button type="button" class="btn" data-quick-sample="multiCarousel">体验小红书多卡拆分</button>
            </div>
          </div>

          <div id="slidesContainer" class="slides-stack" style="display:none;"></div>
        </div>
      </div>
    </section>

    <!-- 右岛：独立属性检查器 (macOS Inspector Sidebar，仅卡片模式展示) -->
    <aside id="inspectorIsland" class="bento-island inspector-island" aria-label="卡片主题与版式属性栏">
      <div class="island-head">
        <div class="island-title-group">
          <span class="island-title">属性检查器</span>
        </div>
        <button id="btnResetCardStyle" type="button" class="btn btn-ghost-danger" title="恢复默认卡片尺寸与版式参数">
          重置版式
        </button>
      </div>

      <div class="inspector-body">
        <!-- 分组 1：14 套卡片主题网格 -->
        <div class="insp-section">
          <div class="insp-sec-title">
            <span>卡片主题 (14 款)</span>
            <span id="activeThemeNameLabel">暖陶人文</span>
          </div>
          <div id="categoryTabsContainer" class="insp-cat-tabs" role="tablist" aria-label="主题分类筛选"></div>
          <div id="themePillsContainer" class="theme-grid" aria-label="选择卡片主题"></div>
        </div>

        <!-- 分组 2：画幅比例、衬底与构图开关 -->
        <div class="insp-section">
          <div class="insp-sec-title">
            <span>画幅与构图</span>
          </div>

          <div id="ratioSegGroup" class="ratio-seg" role="group" aria-label="卡片画幅比例">
            <button type="button" class="ratio-btn active" data-ratio="auto">长图自适应</button>
            <button type="button" class="ratio-btn" data-ratio="3:4">小红书 3:4</button>
            <button type="button" class="ratio-btn" data-ratio="1:1">方形 1:1</button>
          </div>
          <select id="optAspectRatio" style="display:none;" aria-hidden="true">
            <option value="auto">长图自适应</option>
            <option value="3:4">小红书竖版 (3:4)</option>
            <option value="1:1">方形卡片 (1:1)</option>
          </select>

          <div class="ios-group">
            <div class="ios-row">
              <label class="ios-label" for="optCardBackdrop">外框衬底</label>
              <select id="optCardBackdrop" class="insp-select">
                <option value="auto">跟随主题推荐</option>
                <option value="none">透明无框 (贴 PPT)</option>
                <option value="aurora">极光蓝紫渐变</option>
                <option value="ocean">深海青蓝渐变</option>
                <option value="mint">清晨薄荷渐变</option>
                <option value="sunset">落日暖霞渐变</option>
                <option value="pop-yellow">波普撞色明黄</option>
                <option value="terracotta-mist">暖陶莫兰迪</option>
                <option value="midnight">深空暗夜衬底</option>
              </select>
            </div>

            <div class="ios-row">
              <label class="switch-row" title="将 Markdown 中的独立 --- 分隔线切分为多张连续卡片">
                <span class="ios-label">按 <code>---</code> 拆分多卡</span>
                <input type="checkbox" id="optSplitSlides" class="ios-switch" />
              </label>
            </div>

            <div class="ios-row">
              <label class="switch-row" title="显示备忘录顶栏、装订孔、终端栏或窗口圆点">
                <span class="ios-label">主题专属顶栏</span>
                <input type="checkbox" id="optShowChrome" class="ios-switch" checked />
              </label>
            </div>

            <div class="ios-row">
              <label class="switch-row" title="放大并居中排版公式，适合制作 PPT 独立公式卡片">
                <span class="ios-label">公式海报特写</span>
                <input type="checkbox" id="optPosterMath" class="ios-switch" />
              </label>
            </div>

            <div class="ios-row">
              <label class="switch-row" title="收紧段落空行，与纯文本去除空行保持同步">
                <span class="ios-label">紧凑行距 (去空行)</span>
                <input type="checkbox" id="optCardCompactLines" class="ios-switch" />
              </label>
            </div>
          </div>
        </div>

        <!-- 分组 3：尺寸、字体、代码块与页眉页脚 -->
        <div class="insp-section">
          <div class="insp-sec-title">
            <span>版式与署名微调</span>
          </div>

          <div class="ios-group">
            <div class="ios-row ios-row-stack">
              <div class="ios-row-top">
                <label class="ios-label" for="optWidthRange">卡片宽度</label>
                <span id="widthRangeVal" class="range-val">640px</span>
              </div>
              <input type="range" id="optWidthRange" min="400" max="1040" step="20" value="640" />
            </div>

            <div class="ios-row ios-row-stack">
              <div class="ios-row-top">
                <label class="ios-label" for="optFontSizeRange">正文字号</label>
                <span id="fontSizeVal" class="range-val">16px</span>
              </div>
              <input type="range" id="optFontSizeRange" min="14" max="22" step="1" value="16" />
            </div>

            <div class="ios-row">
              <label class="ios-label" for="optCardPadding">内边距</label>
              <select id="optCardPadding" class="insp-select">
                <option value="compact">紧凑边距</option>
                <option value="standard" selected>标准边距</option>
                <option value="spacious">宽裕杂志留白</option>
              </select>
            </div>

            <div class="ios-row">
              <label class="ios-label" for="optFontFamily">正文字体</label>
              <select id="optFontFamily" class="insp-select">
                <option value="auto">跟随主题默认</option>
                <option value="sans">现代无衬线 (Sans)</option>
                <option value="serif">优雅学术衬线 (Serif)</option>
                <option value="mono">极客等宽 (Mono)</option>
              </select>
            </div>

            <div class="ios-row">
              <label class="ios-label" for="optCodeTheme">代码配色</label>
              <select id="optCodeTheme" class="insp-select">
                <option value="auto">跟随卡片主题</option>
                <option value="one-dark">Atom One Dark (深色)</option>
                <option value="github-light">GitHub Light (浅色)</option>
              </select>
            </div>

            <div class="ios-row">
              <label class="switch-row" title="多张卡片拆分模式下在右下角显示 01 / 03 页码">
                <span class="ios-label">多卡显示页码</span>
                <input type="checkbox" id="optShowPageNum" class="ios-switch" checked />
              </label>
            </div>

            <div class="ios-row">
              <label class="ios-label" for="inpHeaderTitle">页眉标题</label>
              <input type="text" id="inpHeaderTitle" class="insp-input" placeholder="选填，如：推导笔记" maxlength="40" />
            </div>

            <div class="ios-row">
              <label class="ios-label" for="inpFooterSign">页脚署名</label>
              <input type="text" id="inpFooterSign" class="insp-input" placeholder="选填，留空零水印" maxlength="50" />
            </div>
          </div>
        </div>
      </div>
    </aside>

  </main>

  <!-- 同源静态渲染与高清截图库 -->
  <script src="vendor/katex/katex.min.js"></script>
  <script src="vendor/marked.umd.js"></script>
  <script src="vendor/purify.min.js"></script>
  <script src="vendor/highlight.min.js"></script>
  <script src="vendor/modern-screenshot.js"></script>

  <!-- 内联核心纯文本清洗与逆向 LaTeX 引擎 -->
  <script>
__CLEANER_CODE__
  </script>

  <!-- 内联多主题卡片渲染与多格式导出模块 -->
  <script>
__CARD_RENDERER_CODE__
  </script>

  <!-- Bento Studio 3.0 状态与交互控制器 -->
  <script>
    (function () {
      'use strict';

      const SAMPLES = {
        benchmark: [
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
          '​',
          ' −z ',
          'base',
          '​',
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
          '​',
          ' −μ ',
          'A',
          '​',
          ' 。'
        ].join('\n'),

        cardShowcase: [
          '## 缩放点积注意力与状态投影推导',
          '',
          '> 将高维上下文表征 $\\hat{z} \\in \\mathbb{R}^d$ 沿判别轴 $u \\propto \\mu_B - \\mu_A$ 正交投影，可实现无监督状态分离。',
          '',
          '核心注意力权重矩阵与条件高斯似然定义为：',
          '',
          '$$',
          '\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt{d_k}}\\right)V, \\qquad p(x \\mid \\mu, \\sigma) = \\frac{1}{\\sqrt{2\\pi}\\sigma}\\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)',
          '$$',
          '',
          '| 评估设定 | 目标表达式 | 收敛复杂度 | 验证集 R² |',
          '| :--- | :--- | :--- | :--- |',
          '| 基线空间插补 | $\\Delta z = z_{\\mathrm{ctx}} - z_{\\mathrm{base}}$ | $\\mathcal{O}(N d)$ | 0.842 |',
          '| 状态轴投影 (Ours) | $s = \\hat{z}^{\\top} u$ | $\\mathcal{O}(N)$ | **0.936** |',
          '',
          '\x60\x60\x60python',
          'def project_state_score(z_hat, mu_a, mu_b, eps=1e-8):',
          '    u = (mu_b - mu_a) / (np.linalg.norm(mu_b - mu_a) + eps)',
          '    return z_hat @ u  # 标量投影得分 s',
          '\x60\x60\x60'
        ].join('\n'),

        multiCarousel: [
          '# 3 分钟读懂贝叶斯变分推断',
          '',
          '> 为什么我们需要 **ELBO（证据下界）**？在隐变量模型中，直接计算边缘似然往往包含高维难解积分：',
          '',
          '$$',
          'p_{\\theta}(x) = \\int p_{\\theta}(x, z) \\, \\mathrm{d}z',
          '$$',
          '',
          '- 隐空间维度较高时，蒙特卡洛采样方差过大',
          '- 后验分布 $p_{\\theta}(z \\mid x)$ 缺乏闭式解析解',
          '',
          '---',
          '',
          '## 核心推导：Jensen 不等式构造下界',
          '',
          '引入变分近似分布 $q_{\\phi}(z \\mid x)$，对对数似然做期望变换：',
          '',
          '$$',
          '\\log p_{\\theta}(x) \\geq \\mathbb{E}_{q_{\\phi}(z \\mid x)}\\left[\\log \\frac{p_{\\theta}(x, z)}{q_{\\phi}(z \\mid x)}\\right] \\triangleq \\mathcal{L}_{\\mathrm{ELBO}}',
          '$$',
          '',
          '进一步拆解为 **重构项** 与 **KL 正则项**：',
          '',
          '$$',
          '\\mathcal{L}_{\\mathrm{ELBO}} = \\mathbb{E}_{q_{\\phi}}\\big[\\log p_{\\theta}(x \\mid z)\\big] - D_{\\mathrm{KL}}\\big(q_{\\phi}(z \\mid x) \\,\\|\\, p(z)\\big)',
          '$$',
          '',
          '---',
          '',
          '## 重参数化技巧 (Reparameterization)',
          '',
          '令 $z = \\mu_{\\phi}(x) + \\sigma_{\\phi}(x) \\odot \\varepsilon$，其中 $\\varepsilon \\sim \\mathcal{N}(0, I)$，即可对参数 $\\phi$ 低方差反向传播：',
          '',
          '\x60\x60\x60python',
          'def reparameterize(mu, logvar):',
          '    std = torch.exp(0.5 * logvar)',
          '    eps = torch.randn_like(std)',
          '    return mu + std * eps',
          '\x60\x60\x60'
        ].join('\n'),

        posterFormula: '\\mathcal{L}_{\\mathrm{ELBO}}(\\theta, \\phi; x) = \\mathbb{E}_{q_{\\phi}(z \\mid x)}\\big[\\log p_{\\theta}(x \\mid z)\\big] - D_{\\mathrm{KL}}\\big(q_{\\phi}(z \\mid x) \\,\\|\\, p(z)\\big)',

        purePptFormula: 'Perf_{\\mathrm{lin}}(Z) \\propto I_{\\mathrm{linear}}(Y; Z) \\le I(Y; Z)',

        advanced: [
          '损失函数定义为样本加权和 ',
          '∑',
          '𝑖',
          '=',
          '1',
          '𝑛',
          '𝑥',
          '𝑖',
          '2',
          'i=1',
          '∑',
          'n',
          ' x ',
          'i',
          '2',
          '',
          ' ，其中归一化系数为 ',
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
          ' ，速度向量记作 ',
          '𝑣',
          '→',
          'v，距离满足 ',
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
        ].join('\n')
      };

      const workspace = document.getElementById('workspace');
      const inputArea = document.getElementById('inputArea');
      const outputArea = document.getElementById('outputArea');
      const outputRichArea = document.getElementById('outputRichArea');
      const plainViewWrap = document.getElementById('plainViewWrap');
      const formulaStudioWrap = document.getElementById('formulaStudioWrap');
      const cardStudioWrap = document.getElementById('cardStudioWrap');
      const tabPlainMode = document.getElementById('tabPlainMode');
      const tabFormulaMode = document.getElementById('tabFormulaMode');
      const tabCardMode = document.getElementById('tabCardMode');

      const colorHighlightBar = document.getElementById('colorHighlightBar');
      const btnClearHighlight = document.getElementById('btnClearHighlight');
      const formulaStatusDot = document.getElementById('formulaStatusDot');
      const formulaCountBadge = document.getElementById('formulaCountBadge');
      const optFormulaScale = document.getElementById('optFormulaScale');
      const btnDownloadAllFormulas = document.getElementById('btnDownloadAllFormulas');
      const downloadAllFormulasLabel = document.getElementById('downloadAllFormulasLabel');
      const formulaBgSeg = document.getElementById('formulaBgSeg');
      const formulaColorSeg = document.getElementById('formulaColorSeg');
      const optFormulaFontSize = document.getElementById('optFormulaFontSize');
      const optFormulaPadding = document.getElementById('optFormulaPadding');
      const optLatexFormat = document.getElementById('optLatexFormat');
      const optOnlyBlockFormula = document.getElementById('optOnlyBlockFormula');
      const formulaEmptyHint = document.getElementById('formulaEmptyHint');
      const formulaItemsList = document.getElementById('formulaItemsList');

      const btnPasteClean = document.getElementById('btnPasteClean');
      const btnCopyText = document.getElementById('btnCopyText');
      const btnCopyLabel = document.getElementById('btnCopyLabel');
      const iconCopyDefault = document.getElementById('iconCopyDefault');
      const iconCopyDone = document.getElementById('iconCopyDone');
      const btnClear = document.getElementById('btnClear');
      const btnTheme = document.getElementById('btnTheme');
      const sampleSelector = document.getElementById('sampleSelector');

      const optAutoCopy = document.getElementById('optAutoCopy');
      const optRemoveEmptyLines = document.getElementById('optRemoveEmptyLines');
      const optRemoveSpaces = document.getElementById('optRemoveSpaces');
      const optCardCompactLines = document.getElementById('optCardCompactLines');
      const optPreferHtml = document.getElementById('optPreferHtml');
      const optSubscript = document.getElementById('optSubscript');
      const optSpacing = document.getElementById('optSpacing');

      const btnToggleInspector = document.getElementById('btnToggleInspector');
      const btnResetCardStyle = document.getElementById('btnResetCardStyle');
      const categoryTabsContainer = document.getElementById('categoryTabsContainer');
      const themePillsContainer = document.getElementById('themePillsContainer');
      const activeThemeNameLabel = document.getElementById('activeThemeNameLabel');
      const ratioSegGroup = document.getElementById('ratioSegGroup');

      const optCardBackdrop = document.getElementById('optCardBackdrop');
      const optAspectRatio = document.getElementById('optAspectRatio');
      const optSplitSlides = document.getElementById('optSplitSlides');
      const optShowChrome = document.getElementById('optShowChrome');
      const optPosterMath = document.getElementById('optPosterMath');

      const optWidthRange = document.getElementById('optWidthRange');
      const widthRangeVal = document.getElementById('widthRangeVal');
      const optFontSizeRange = document.getElementById('optFontSizeRange');
      const fontSizeVal = document.getElementById('fontSizeVal');
      const optCardPadding = document.getElementById('optCardPadding');
      const optFontFamily = document.getElementById('optFontFamily');
      const optCodeTheme = document.getElementById('optCodeTheme');
      const optShowPageNum = document.getElementById('optShowPageNum');
      const inpHeaderTitle = document.getElementById('inpHeaderTitle');
      const inpFooterSign = document.getElementById('inpFooterSign');

      const optExportFormat = document.getElementById('optExportFormat');
      const btnCopyCardImg = document.getElementById('btnCopyCardImg');
      const copyCardImgLabel = document.getElementById('copyCardImgLabel');
      const btnDownloadCard = document.getElementById('btnDownloadCard');
      const downloadCardLabel = document.getElementById('downloadCardLabel');

      const cardViewport = document.getElementById('cardViewport');
      const cardEmptyHint = document.getElementById('cardEmptyHint');
      const slidesContainer = document.getElementById('slidesContainer');

      const inputMeta = document.getElementById('inputMeta');
      const outputMeta = document.getElementById('outputMeta');
      const channelBadge = document.getElementById('channelBadge');
      const cardChannelBadge = document.getElementById('cardChannelBadge');
      const plainStatusDot = document.getElementById('plainStatusDot');
      const cardStatusDot = document.getElementById('cardStatusDot');
      const statInvisible = document.getElementById('statInvisible');
      const statMathItalic = document.getElementById('statMathItalic');
      const statMergedLines = document.getElementById('statMergedLines');
      const toast = document.getElementById('toast');
      const toastText = document.getElementById('toastText');

      let activeMode = 'plain';
      let activeCategory = 'all';
      let activeCardTheme = 'claude-editorial';
      let inspectorCollapsed = false;
      let formulaBg = 'white';
      let formulaFg = '#000000';
      let lastHtmlClipboard = '';
      let lastPlainForHtml = '';
      let lastRichPayload = { text: '', html: '', clipboardHtml: '' };
      let toastTimer = null;
      let copyBtnTimer = null;

      function syncFormulaBgButtons() {
        formulaBgSeg.querySelectorAll('.mini-seg-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.fbg === formulaBg);
        });
      }

      function syncFormulaFgButtons() {
        formulaColorSeg.querySelectorAll('.fg-color-dot').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.ffg === formulaFg);
        });
      }

      function getDefaultCopyBtnText() {
        return optSubscript.value === 'rich' ? '复制富文本' : '复制纯文本';
      }

      function syncPlainViewDisplayMode() {
        const isRich = optSubscript.value === 'rich';
        outputArea.style.display = isRich ? 'none' : 'block';
        outputRichArea.style.display = isRich ? 'block' : 'none';
        if (!btnCopyText.classList.contains('copied')) {
          btnCopyLabel.textContent = getDefaultCopyBtnText();
        }
      }

      function syncRatioButtons(val) {
        optAspectRatio.value = val;
        ratioSegGroup.querySelectorAll('.ratio-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.ratio === val);
        });
      }

      function updateActiveThemeLabel() {
        const found = MathCardRenderer.getThemeById(activeCardTheme);
        if (found && activeThemeNameLabel) {
          activeThemeNameLabel.textContent = found.name;
        }
      }

      function renderCategoryTabs() {
        categoryTabsContainer.innerHTML = '';
        MathCardRenderer.THEME_CATEGORIES.forEach(cat => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.role = 'tab';
          btn.setAttribute('aria-selected', String(cat.id === activeCategory));
          btn.className = 'cat-tab' + (cat.id === activeCategory ? ' active' : '');
          btn.textContent = cat.name.replace(/^精选/, '');
          btn.addEventListener('click', () => {
            activeCategory = cat.id;
            renderCategoryTabs();
            renderThemePills();
          });
          categoryTabsContainer.appendChild(btn);
        });
      }

      function renderThemePills() {
        themePillsContainer.innerHTML = '';
        const list = activeCategory === 'all'
          ? MathCardRenderer.CARD_THEMES
          : MathCardRenderer.CARD_THEMES.filter(t => t.category === activeCategory);

        list.forEach(t => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'theme-pill' + (t.id === activeCardTheme ? ' active' : '');
          btn.dataset.themeId = t.id;
          btn.title = t.name;
          btn.innerHTML = '<span class="theme-dot" style="background:' + t.swatch + '"></span><span>' + t.name + '</span>';
          btn.addEventListener('click', () => {
            activeCardTheme = t.id;
            optShowChrome.checked = !!t.defaultChromeOn;
            updateActiveThemeLabel();
            renderThemePills();
            renderCardPreview();
            savePrefs();
          });
          themePillsContainer.appendChild(btn);
        });
        updateActiveThemeLabel();
      }

      try {
        const saved = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
        if (typeof saved.autoCopy === 'boolean') optAutoCopy.checked = saved.autoCopy;
        if (typeof saved.removeEmptyLines === 'boolean') {
          optRemoveEmptyLines.checked = saved.removeEmptyLines;
          optCardCompactLines.checked = saved.removeEmptyLines;
        }
        if (typeof saved.removeSpaces === 'boolean') optRemoveSpaces.checked = saved.removeSpaces;
        if (typeof saved.preferHtml === 'boolean') optPreferHtml.checked = saved.preferHtml;
        if (saved.subscript && ['smart', 'unicode', 'rich', 'underscore'].includes(saved.subscript)) {
          optSubscript.value = saved.subscript;
        }
        if (saved.spacing) optSpacing.value = saved.spacing;
        if (saved.activeMode === 'card' || saved.activeMode === 'formula' || saved.activeMode === 'plain') {
          activeMode = saved.activeMode;
        }
        if (saved.formulaBg === 'white' || saved.formulaBg === 'transparent') formulaBg = saved.formulaBg;
        if (saved.formulaFg) formulaFg = saved.formulaFg;
        if (saved.formulaFontSize) optFormulaFontSize.value = String(saved.formulaFontSize);
        if (saved.formulaPadding) optFormulaPadding.value = saved.formulaPadding;
        if (saved.latexFormat) optLatexFormat.value = saved.latexFormat;
        if (typeof saved.onlyBlockFormula === 'boolean') optOnlyBlockFormula.checked = saved.onlyBlockFormula;
        if (saved.formulaScale) optFormulaScale.value = saved.formulaScale;
        if (saved.cardTheme && MathCardRenderer.CARD_THEMES.some(t => t.id === saved.cardTheme)) {
          activeCardTheme = saved.cardTheme;
        }
        if (saved.cardBackdrop) optCardBackdrop.value = saved.cardBackdrop;
        if (saved.aspectRatio) syncRatioButtons(saved.aspectRatio);
        if (typeof saved.splitSlides === 'boolean') optSplitSlides.checked = saved.splitSlides;
        if (typeof saved.showChrome === 'boolean') optShowChrome.checked = saved.showChrome;
        if (typeof saved.posterMath === 'boolean') optPosterMath.checked = saved.posterMath;
        if (saved.cardWidthPx) {
          optWidthRange.value = String(saved.cardWidthPx);
          widthRangeVal.textContent = saved.cardWidthPx + 'px';
        }
        if (saved.fontSizePx) {
          optFontSizeRange.value = String(saved.fontSizePx);
          fontSizeVal.textContent = saved.fontSizePx + 'px';
        }
        if (saved.cardPadding) optCardPadding.value = saved.cardPadding;
        if (saved.fontFamily) optFontFamily.value = saved.fontFamily;
        if (saved.codeTheme) optCodeTheme.value = saved.codeTheme;
        if (typeof saved.showPageNum === 'boolean') optShowPageNum.checked = saved.showPageNum;
        if (saved.headerTitle) inpHeaderTitle.value = saved.headerTitle;
        if (saved.footerSign) inpFooterSign.value = saved.footerSign;
        if (saved.exportFormat) optExportFormat.value = saved.exportFormat;
        if (typeof saved.inspectorCollapsed === 'boolean') inspectorCollapsed = saved.inspectorCollapsed;
      } catch (_) {}

      function applyInspectorCollapseState() {
        workspace.setAttribute('data-inspector', inspectorCollapsed ? 'collapsed' : 'open');
        btnToggleInspector.classList.toggle('active-toggle', !inspectorCollapsed);
        btnToggleInspector.setAttribute('aria-expanded', String(!inspectorCollapsed));
      }

      renderCategoryTabs();
      renderThemePills();
      syncFormulaBgButtons();
      syncFormulaFgButtons();
      applyInspectorCollapseState();
      syncPlainViewDisplayMode();
      switchOutputMode(activeMode, false);

      btnToggleInspector.addEventListener('click', () => {
        inspectorCollapsed = !inspectorCollapsed;
        applyInspectorCollapseState();
        savePrefs();
        requestAnimationFrame(() => {
          slidesContainer.querySelectorAll('.mc-body').forEach(bodyEl => {
            MathCardRenderer.enhanceRenderedCardDom(bodyEl, window.hljs);
          });
        });
      });

      btnResetCardStyle.addEventListener('click', () => {
        optWidthRange.value = '640';
        widthRangeVal.textContent = '640px';
        optFontSizeRange.value = '16';
        fontSizeVal.textContent = '16px';
        optCardPadding.value = 'standard';
        optFontFamily.value = 'auto';
        optCodeTheme.value = 'auto';
        optCardBackdrop.value = 'auto';
        syncRatioButtons('auto');
        optPosterMath.checked = false;
        inpHeaderTitle.value = '';
        inpFooterSign.value = '';
        savePrefs();
        renderCardPreview();
        showToast('已恢复默认卡片尺寸与版式设置');
      });

      ratioSegGroup.querySelectorAll('.ratio-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          syncRatioButtons(btn.dataset.ratio);
          savePrefs();
          renderCardPreview();
        });
      });

      function savePrefs(extra) {
        try {
          const prev = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
          localStorage.setItem('ai_math_cleaner_prefs', JSON.stringify(Object.assign({}, prev, {
            autoCopy: optAutoCopy.checked,
            removeEmptyLines: optRemoveEmptyLines.checked,
            removeSpaces: optRemoveSpaces.checked,
            preferHtml: optPreferHtml.checked,
            subscript: optSubscript.value,
            spacing: optSpacing.value,
            activeMode,
            cardTheme: activeCardTheme,
            cardBackdrop: optCardBackdrop.value,
            aspectRatio: optAspectRatio.value,
            splitSlides: optSplitSlides.checked,
            showChrome: optShowChrome.checked,
            posterMath: optPosterMath.checked,
            cardWidthPx: Number(optWidthRange.value),
            fontSizePx: Number(optFontSizeRange.value),
            cardPadding: optCardPadding.value,
            fontFamily: optFontFamily.value,
            codeTheme: optCodeTheme.value,
            showPageNum: optShowPageNum.checked,
            headerTitle: inpHeaderTitle.value,
            footerSign: inpFooterSign.value,
            exportFormat: optExportFormat.value,
            inspectorCollapsed,
            formulaBg,
            formulaFg,
            formulaFontSize: Number(optFormulaFontSize.value),
            formulaPadding: optFormulaPadding.value,
            latexFormat: optLatexFormat.value,
            onlyBlockFormula: optOnlyBlockFormula.checked,
            formulaScale: optFormulaScale.value
          }, extra || {})));
        } catch (_) {}
      }

      function switchOutputMode(mode, shouldSave = true) {
        if (mode === 'card') activeMode = 'card';
        else if (mode === 'formula') activeMode = 'formula';
        else activeMode = 'plain';

        const isPlain = activeMode === 'plain';
        const isFormula = activeMode === 'formula';
        const isCard = activeMode === 'card';

        workspace.setAttribute('data-mode', activeMode);
        tabPlainMode.classList.toggle('active', isPlain);
        tabPlainMode.setAttribute('aria-selected', String(isPlain));
        tabFormulaMode.classList.toggle('active', isFormula);
        tabFormulaMode.setAttribute('aria-selected', String(isFormula));
        tabCardMode.classList.toggle('active', isCard);
        tabCardMode.setAttribute('aria-selected', String(isCard));

        plainViewWrap.style.display = isPlain ? 'flex' : 'none';
        formulaStudioWrap.classList.toggle('active', isFormula);
        cardStudioWrap.classList.toggle('active', isCard);

        if (isFormula) renderFormulaStudio();
        if (isCard) renderCardPreview();
        if (shouldSave) savePrefs();
      }

      tabPlainMode.addEventListener('click', () => switchOutputMode('plain'));
      tabFormulaMode.addEventListener('click', () => switchOutputMode('formula'));
      tabCardMode.addEventListener('click', () => switchOutputMode('card'));

      btnTheme.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        savePrefs({ theme: next });
      });

      function showToast(msg) {
        toastText.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
      }

      function triggerCopyButtonFeedback() {
        btnCopyText.classList.add('copied');
        iconCopyDefault.style.display = 'none';
        iconCopyDone.style.display = 'block';
        btnCopyLabel.textContent = '已复制';
        clearTimeout(copyBtnTimer);
        copyBtnTimer = setTimeout(() => {
          btnCopyText.classList.remove('copied');
          iconCopyDefault.style.display = 'block';
          iconCopyDone.style.display = 'none';
          btnCopyLabel.textContent = getDefaultCopyBtnText();
        }, 1600);
      }

      async function copyTextToClipboard(text, customMsg) {
        if (!text) return false;
        const isRich = optSubscript.value === 'rich' && lastRichPayload && lastRichPayload.clipboardHtml;

        if (isRich) {
          try {
            if (navigator.clipboard && window.ClipboardItem) {
              await navigator.clipboard.write([
                new ClipboardItem({
                  'text/html': new Blob([lastRichPayload.clipboardHtml], { type: 'text/html' }),
                  'text/plain': new Blob([text], { type: 'text/plain' })
                })
              ]);
              triggerCopyButtonFeedback();
              showToast(customMsg || '已复制富文本真上下标（可直接粘贴至 Word / PPT / 飞书）');
              return true;
            }
          } catch (_) {}

          // Range 选区回退复制富文本 HTML
          try {
            const prevWrapDisplay = plainViewWrap.style.display;
            const prevRichDisplay = outputRichArea.style.display;
            plainViewWrap.style.display = 'flex';
            outputRichArea.style.display = 'block';
            const range = document.createRange();
            range.selectNodeContents(outputRichArea);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            const ok = document.execCommand('copy');
            sel.removeAllRanges();
            plainViewWrap.style.display = prevWrapDisplay;
            outputRichArea.style.display = prevRichDisplay;
            if (ok) {
              triggerCopyButtonFeedback();
              showToast(customMsg || '已复制富文本真上下标（可直接粘贴至 Word / PPT / 飞书）');
              return true;
            }
          } catch (_) {}
        }

        try {
          await navigator.clipboard.writeText(text);
          triggerCopyButtonFeedback();
          showToast(customMsg || '已复制干净纯文本到剪贴板');
          return true;
        } catch (_) {
          const prevWrapDisplay = plainViewWrap.style.display;
          const prevAreaDisplay = outputArea.style.display;
          plainViewWrap.style.display = 'flex';
          outputArea.style.display = 'block';
          outputArea.select();
          const ok = document.execCommand('copy');
          outputArea.style.display = prevAreaDisplay;
          plainViewWrap.style.display = prevWrapDisplay;
          if (ok) {
            triggerCopyButtonFeedback();
            showToast(customMsg || '已复制干净纯文本到剪贴板');
          }
          return ok;
        }
      }

      function countDiagnostics(raw, cleaned) {
        const invMatches = raw.match(/[\u00A0\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g);
        let mathItalics = 0;
        for (const ch of raw) {
          const cp = ch.codePointAt(0);
          if ((cp >= 0x1D400 && cp <= 0x1D7FF) || cp === 0x210E) mathItalics++;
        }
        const inLines = raw ? raw.replace(/\r\n?/g, '\n').split('\n').length : 0;
        const outLines = cleaned ? cleaned.split('\n').length : 0;
        return {
          inLines,
          outLines,
          invisible: invMatches ? invMatches.length : 0,
          mathItalics,
          mergedLines: Math.max(0, inLines - outLines)
        };
      }

      function renderCardPreview() {
        const raw = inputArea.value;
        if (!raw || !raw.trim()) {
          cardEmptyHint.style.display = 'flex';
          slidesContainer.style.display = 'none';
          slidesContainer.innerHTML = '';
          downloadCardLabel.textContent = '下载图片';
          cardChannelBadge.textContent = '等待输入';
          cardStatusDot.classList.remove('ready');
          return;
        }

        cardStatusDot.classList.add('ready');
        const htmlClip = (optPreferHtml.checked && lastHtmlClipboard && raw === lastPlainForHtml) ? lastHtmlClipboard : '';
        const mdInfo = AIMathCleaner.cleanToMarkdownWithLatex(raw, htmlClip);
        const slides = optSplitSlides.checked
          ? MathCardRenderer.splitMarkdownIntoSlides(mdInfo.markdown)
          : [mdInfo.markdown];

        const validSlides = slides.length > 0 ? slides : [mdInfo.markdown];
        const total = validSlides.length;

        const widthPx = Number(optWidthRange.value) || 640;
        const fontPx = Number(optFontSizeRange.value) || 16;
        const ratioMode = optAspectRatio.value;
        const backdropVal = optCardBackdrop.value;
        const isNoBackdrop = backdropVal === 'none';
        const backdropCss = MathCardRenderer.resolveBackdropCss(activeCardTheme, backdropVal);

        cardViewport.classList.toggle('transparent-grid', isNoBackdrop);
        cardEmptyHint.style.display = 'none';
        slidesContainer.style.display = 'flex';
        slidesContainer.innerHTML = '';

        let minCardHeight = 0;
        if (ratioMode === '3:4') minCardHeight = Math.round((widthPx * 4) / 3);
        else if (ratioMode === '1:1') minCardHeight = widthPx;

        validSlides.forEach((slideMd, idx) => {
          const wrap = document.createElement('div');
          wrap.className = 'slide-item-wrap';

          if (total > 1) {
            const hoverBar = document.createElement('div');
            hoverBar.className = 'slide-hover-bar';
            const bCopy = document.createElement('button');
            bCopy.type = 'button';
            bCopy.className = 'slide-mini-btn';
            bCopy.textContent = '复制第 ' + (idx + 1) + ' 张';
            bCopy.addEventListener('click', () => copySingleStageToClipboard(stageEl, idx + 1));

            const bDown = document.createElement('button');
            bDown.type = 'button';
            bDown.className = 'slide-mini-btn';
            bDown.textContent = '下载第 ' + (idx + 1) + ' 张';
            bDown.addEventListener('click', () => downloadSingleStage(stageEl, idx + 1, total));

            hoverBar.appendChild(bCopy);
            hoverBar.appendChild(bDown);
            wrap.appendChild(hoverBar);
          }

          const stageEl = document.createElement('div');
          stageEl.className = 'capture-stage' + (isNoBackdrop ? ' no-backdrop' : '');
          stageEl.dataset.slideIndex = String(idx);
          if (!isNoBackdrop) {
            stageEl.style.background = backdropCss;
          }

          const cardEl = document.createElement('article');
          cardEl.className = 'mc-card'
            + (optPosterMath.checked ? ' poster-math' : '')
            + (optRemoveEmptyLines.checked ? ' compact-lines' : '');
          cardEl.setAttribute('data-card-theme', activeCardTheme);
          cardEl.setAttribute('data-padding', optCardPadding.value);
          cardEl.setAttribute('data-font-override', optFontFamily.value);
          cardEl.setAttribute('data-code-theme', optCodeTheme.value);
          cardEl.style.width = widthPx + 'px';
          if (minCardHeight > 0) {
            cardEl.style.minHeight = minCardHeight + 'px';
          }

          const chromeHtml = MathCardRenderer.renderThemeChromeHtml(activeCardTheme, {
            showChrome: optShowChrome.checked,
            headerText: inpHeaderTitle.value
          });

          const bodyHtml = MathCardRenderer.renderMarkdownWithMathToHtml(
            slideMd,
            window.katex,
            window.marked,
            window.DOMPurify
          );

          const footerHtml = MathCardRenderer.renderCardFooterHtml({
            footerText: inpFooterSign.value,
            showPageNum: optShowPageNum.checked,
            slideIndex: idx,
            slideTotal: total
          });

          cardEl.innerHTML = chromeHtml + '<div class="mc-body" style="font-size:' + fontPx + 'px;">' + bodyHtml + '</div>' + footerHtml;
          stageEl.appendChild(cardEl);
          wrap.appendChild(stageEl);
          slidesContainer.appendChild(wrap);
        });

        downloadCardLabel.textContent = total > 1 ? ('下载全部 (' + total + ' 张)') : '下载图片';

        const labelMap = {
          'html-dom': '网页 DOM 还原排版',
          'bare-latex': '裸公式智能排版',
          'ghost-reconstructed': '乱码逆向还原公式',
          'markdown-latex': total > 1 ? ('多卡连载 (' + total + ' 页)') : 'Markdown + KaTeX'
        };
        cardChannelBadge.textContent = total > 1 ? ('多卡连载 (' + total + ' 页)') : (labelMap[mdInfo.sourceType] || 'KaTeX 卡片渲染');

        requestAnimationFrame(() => {
          slidesContainer.querySelectorAll('.mc-body').forEach(bodyEl => {
            MathCardRenderer.enhanceRenderedCardDom(bodyEl, window.hljs);
          });
        });
      }

      function parseFormulaExportScale() {
        const val = optFormulaScale.value || 'png-4';
        if (val === 'svg') return { ext: 'svg', scale: 1 };
        const scale = val === 'png-3' ? 3 : 4;
        return { ext: 'png', scale };
      }

      async function copyPureFormulaStagePng(stageEl, idxNo) {
        const { scale } = parseFormulaExportScale();
        const isTrans = formulaBg === 'transparent';
        const blob = await MathCardRenderer.exportStageToPngBlob(stageEl, {
          scale: Math.max(3, scale),
          transparent: isTrans
        });
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          showToast('已复制第 ' + idxNo + ' 条 ' + Math.max(3, scale) + 'x 超清纯净公式 PNG，可直接粘贴至 PPT');
        } else {
          throw new Error('当前浏览器不支持写入图片剪贴板，请点击下载按钮');
        }
      }

      async function downloadPureFormulaStage(stageEl, idxNo, totalCount) {
        const { ext, scale } = parseFormulaExportScale();
        const isTrans = formulaBg === 'transparent';
        const blob = ext === 'svg'
          ? await MathCardRenderer.exportStageToSvgBlob(stageEl, { transparent: isTrans })
          : await MathCardRenderer.exportStageToPngBlob(stageEl, { scale, transparent: isTrans });

        const suffix = totalCount > 1 ? ('-' + String(idxNo).padStart(2, '0')) : '';
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'formula' + suffix + '-' + Date.now().toString().slice(-5) + '.' + ext;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }

      async function copyPlainString(str, toastMsg) {
        if (!str) return false;
        try {
          await navigator.clipboard.writeText(str);
          showToast(toastMsg);
          return true;
        } catch (_) {
          const temp = document.createElement('textarea');
          temp.value = str;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          const ok = document.execCommand('copy');
          temp.remove();
          if (ok) showToast(toastMsg);
          return ok;
        }
      }

      /**
       * 渲染「纯净公式图 (贴PPT) · 一式一图 + Word MathML + 6种 LaTeX」列表
       */
      function renderFormulaStudio() {
        const raw = inputArea.value;
        if (!raw || !raw.trim()) {
          formulaEmptyHint.style.display = 'flex';
          formulaItemsList.style.display = 'none';
          formulaItemsList.innerHTML = '';
          formulaCountBadge.textContent = '等待输入';
          downloadAllFormulasLabel.textContent = '下载公式图';
          formulaStatusDot.classList.remove('ready');
          return;
        }

        const htmlClip = (optPreferHtml.checked && lastHtmlClipboard && raw === lastPlainForHtml) ? lastHtmlClipboard : '';
        const mdInfo = AIMathCleaner.cleanToMarkdownWithLatex(raw, htmlClip);
        const allExtracted = AIMathCleaner.extractFormulasFromMarkdown(mdInfo.markdown);
        let list = optOnlyBlockFormula.checked
          ? allExtracted.filter(f => f.displayMode)
          : allExtracted;

        if (list.length === 0 && allExtracted.length > 0) {
          list = allExtracted;
        }

        if (list.length === 0) {
          formulaEmptyHint.style.display = 'flex';
          formulaItemsList.style.display = 'none';
          formulaItemsList.innerHTML = '';
          formulaCountBadge.textContent = '未检测到公式';
          downloadAllFormulasLabel.textContent = '下载公式图';
          formulaStatusDot.classList.remove('ready');
          return;
        }

        formulaStatusDot.classList.add('ready');
        formulaEmptyHint.style.display = 'none';
        formulaItemsList.style.display = 'flex';
        formulaItemsList.innerHTML = '';

        const total = list.length;
        const fontPx = Number(optFormulaFontSize.value) || 24;
        const padMode = optFormulaPadding.value || 'tight';
        const isTrans = formulaBg === 'transparent';
        const isWhiteFg = formulaFg.toLowerCase() === '#ffffff';
        const latexFmt = optLatexFormat.value || 'display-dollar';

        formulaCountBadge.textContent = total === 1 ? '单条纯净公式' : ('共提取 ' + total + ' 条公式');
        downloadAllFormulasLabel.textContent = total > 1 ? ('下载全部 (' + total + ' 张)') : '下载公式图';

        list.forEach((item, idx) => {
          const tile = document.createElement('div');
          tile.className = 'formula-tile';

          const well = document.createElement('div');
          well.className = 'formula-preview-well' + (isWhiteFg ? ' dark-well' : '');

          const stageEl = document.createElement('div');
          stageEl.className = 'pure-formula-stage';
          stageEl.setAttribute('data-fpad', padMode);
          stageEl.style.fontSize = fontPx + 'px';
          stageEl.style.color = formulaFg;
          stageEl.style.background = isTrans ? 'transparent' : '#ffffff';

          if (window.katex && typeof window.katex.renderToString === 'function') {
            stageEl.innerHTML = window.katex.renderToString(item.tex, {
              displayMode: true,
              throwOnError: false,
              strict: false,
              trust: false,
              output: 'html'
            });
          } else {
            stageEl.textContent = item.tex;
          }

          well.appendChild(stageEl);
          tile.appendChild(well);

          const formattedLatex = MathCardRenderer.formatLatexWithDelimiter(item.tex, latexFmt);

          const bar = document.createElement('div');
          bar.className = 'formula-tile-bar';

          const previewBox = document.createElement('div');
          previewBox.className = 'formula-code-preview';
          const idxPill = document.createElement('span');
          idxPill.className = 'formula-idx-pill';
          idxPill.textContent = '#' + String(idx + 1).padStart(2, '0');
          const texSpan = document.createElement('span');
          texSpan.className = 'formula-tex-snippet';
          texSpan.title = formattedLatex;
          texSpan.textContent = formattedLatex.replace(/\s+/g, ' ');
          previewBox.appendChild(idxPill);
          previewBox.appendChild(texSpan);

          const actBox = document.createElement('div');
          actBox.className = 'formula-tile-actions';

          // 1. 复制纯净 PNG 主按钮
          const btnPng = document.createElement('button');
          btnPng.type = 'button';
          btnPng.className = 'btn btn-xs btn-primary';
          btnPng.textContent = '复制 PNG';
          btnPng.title = '复制紧贴边缘的 4x 超清公式图，直接 Ctrl+V 贴入 PPT';
          btnPng.addEventListener('click', async () => {
            btnPng.disabled = true;
            try {
              await copyPureFormulaStagePng(stageEl, idx + 1);
            } catch (err) {
              showToast(err && err.message ? err.message : '复制 PNG 失败，请点击右侧下载');
            } finally {
              btnPng.disabled = false;
            }
          });

          // 2. 复制 Word 原生公式 (MathML)
          const btnWord = document.createElement('button');
          btnWord.type = 'button';
          btnWord.className = 'btn btn-xs';
          btnWord.textContent = '复制 Word 公式';
          btnWord.title = '复制纯净 MathML，在 Microsoft Word / WPS 中按 Ctrl+V 直接变为原生可编辑公式';
          btnWord.addEventListener('click', () => {
            const mml = MathCardRenderer.latexToWordMathML(item.tex, window.katex);
            if (!mml) {
              showToast('生成 Word 公式失败');
              return;
            }
            copyPlainString(mml, '已复制 Word 原生公式 (MathML)，去 Word 按 Ctrl+V 即变可编辑公式');
          });

          // 3. 按选定 6 种格式之一复制 LaTeX
          const btnTex = document.createElement('button');
          btnTex.type = 'button';
          btnTex.className = 'btn btn-xs';
          btnTex.textContent = '复制 LaTeX';
          btnTex.title = '按上方选定的定界符格式复制 LaTeX 源码';
          btnTex.addEventListener('click', () => {
            const outTex = MathCardRenderer.formatLatexWithDelimiter(item.tex, optLatexFormat.value);
            copyPlainString(outTex, '已复制 LaTeX 公式源码');
          });

          // 4. 下载单张 PNG / SVG
          const btnDl = document.createElement('button');
          btnDl.type = 'button';
          btnDl.className = 'btn btn-xs';
          btnDl.textContent = '下载';
          btnDl.title = '下载当前纯净公式图片';
          btnDl.addEventListener('click', async () => {
            btnDl.disabled = true;
            try {
              await downloadPureFormulaStage(stageEl, idx + 1, total);
              showToast('已下载第 ' + (idx + 1) + ' 张纯净公式图');
            } catch (err) {
              showToast('下载失败：' + (err && err.message ? err.message : '请重试'));
            } finally {
              btnDl.disabled = false;
            }
          });

          actBox.appendChild(btnPng);
          actBox.appendChild(btnWord);
          actBox.appendChild(btnTex);
          actBox.appendChild(btnDl);

          bar.appendChild(previewBox);
          bar.appendChild(actBox);
          tile.appendChild(bar);
          formulaItemsList.appendChild(tile);
        });
      }

      function runTransform(triggerAutoCopy = false) {
        syncPlainViewDisplayMode();
        const raw = inputArea.value;
        if (!raw) {
          outputArea.value = '';
          outputRichArea.innerHTML = '';
          lastRichPayload = { text: '', html: '', clipboardHtml: '' };
          inputMeta.textContent = '0 行 · 0 字符';
          outputMeta.textContent = '0 行 · 0 字符';
          channelBadge.textContent = '等待输入';
          plainStatusDot.classList.remove('ready');
          statInvisible.textContent = '0';
          statMathItalic.textContent = '0';
          statMergedLines.textContent = '0';
          renderFormulaStudio();
          renderCardPreview();
          return;
        }

        plainStatusDot.classList.add('ready');
        const subMode = optSubscript.value;
        const opts = {
          subscriptMode: subMode,
          compactOperators: optSpacing.value === 'compact',
          removeEmptyLines: optRemoveEmptyLines.checked,
          removeSpaces: optRemoveSpaces.checked
        };
        const htmlClip = (optPreferHtml.checked && lastHtmlClipboard && raw === lastPlainForHtml) ? lastHtmlClipboard : '';
        let cleaned = '';
        let usedChannel = 'plain';

        if (subMode === 'rich') {
          const richRes = AIMathCleaner.cleanMathRich(raw, htmlClip, opts);
          cleaned = richRes.text;
          usedChannel = richRes.channel;
          lastRichPayload = richRes;
          outputRichArea.innerHTML = richRes.html;
        } else {
          lastRichPayload = { text: '', html: '', clipboardHtml: '' };
          outputRichArea.innerHTML = '';
          if (htmlClip) {
            const res = AIMathCleaner.cleanMathHtml(htmlClip, raw, opts);
            cleaned = res.text;
            usedChannel = res.channel;
          } else {
            cleaned = AIMathCleaner.cleanMathText(raw, opts);
          }
        }

        outputArea.value = cleaned;

        const diag = countDiagnostics(raw, cleaned);
        inputMeta.textContent = diag.inLines + ' 行 · ' + ([...raw].length) + ' 字符';
        outputMeta.textContent = diag.outLines + ' 行 · ' + ([...cleaned].length) + ' 字符';

        channelBadge.textContent = subMode === 'rich'
          ? '富文本真上下标 (Word/PPT)'
          : (usedChannel === 'html-dom'
            ? '网页 DOM 无损通道'
            : (/(^|[^\\])(\$|\\\(|\\\[)/.test(raw) ? 'LaTeX + 纯文本引擎' : '双层重影清洗引擎'));

        statInvisible.textContent = String(diag.invisible);
        statMathItalic.textContent = String(diag.mathItalics);
        statMergedLines.textContent = String(diag.mergedLines);

        if (activeMode === 'formula') {
          renderFormulaStudio();
        } else if (activeMode === 'card') {
          renderCardPreview();
        }

        if (triggerAutoCopy && activeMode === 'plain' && optAutoCopy.checked && cleaned) {
          const autoMsg = subMode === 'rich'
            ? ('已自动复制富文本真上下标（缝合 ' + diag.mergedLines + ' 行断行）')
            : ('已清洗并自动复制纯文本（缝合 ' + diag.mergedLines + ' 行断行）');
          copyTextToClipboard(cleaned, autoMsg);
        }
      }

      function parseFormatSelection() {
        const val = optExportFormat.value || 'png-2';
        if (val === 'svg') return { ext: 'svg', scale: 1 };
        const scale = val === 'png-3' ? 3 : 2;
        return { ext: 'png', scale };
      }

      async function copySingleStageToClipboard(stageEl, slideNo) {
        const { scale } = parseFormatSelection();
        const isTrans = optCardBackdrop.value === 'none';
        const blob = await MathCardRenderer.exportStageToPngBlob(stageEl, { scale: Math.max(2, scale), transparent: isTrans });
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          showToast(slideNo ? ('已复制第 ' + slideNo + ' 张高清卡片到剪贴板') : '已复制高清卡片图，可直接粘贴至微信 / PPT');
        } else {
          throw new Error('当前浏览器不支持直接写入图片剪贴板，请使用下载按钮');
        }
      }

      async function downloadSingleStage(stageEl, slideNo, totalSlides) {
        const { ext, scale } = parseFormatSelection();
        const isTrans = optCardBackdrop.value === 'none';
        const blob = ext === 'svg'
          ? await MathCardRenderer.exportStageToSvgBlob(stageEl, { transparent: isTrans })
          : await MathCardRenderer.exportStageToPngBlob(stageEl, { scale, transparent: isTrans });

        const suffix = totalSlides > 1 ? ('-slide-' + String(slideNo).padStart(2, '0')) : '';
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'mathclean-' + activeCardTheme + suffix + '-' + Date.now().toString().slice(-5) + '.' + ext;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }

      btnCopyCardImg.addEventListener('click', async () => {
        const firstStage = slidesContainer.querySelector('.capture-stage');
        if (!firstStage) {
          showToast('请先输入或载入需要生成图片的内容');
          return;
        }
        const origLabel = copyCardImgLabel.textContent;
        btnCopyCardImg.disabled = true;
        copyCardImgLabel.textContent = '渲染中…';
        try {
          await copySingleStageToClipboard(firstStage, 0);
          btnCopyCardImg.classList.add('copied');
          copyCardImgLabel.textContent = '已复制';
          setTimeout(() => {
            btnCopyCardImg.classList.remove('copied');
            copyCardImgLabel.textContent = origLabel;
          }, 1600);
        } catch (err) {
          copyCardImgLabel.textContent = origLabel;
          showToast(err && err.message ? err.message : '复制图片失败，请点击下载按钮');
        } finally {
          btnCopyCardImg.disabled = false;
        }
      });

      btnDownloadCard.addEventListener('click', async () => {
        const stages = Array.from(slidesContainer.querySelectorAll('.capture-stage'));
        if (stages.length === 0) {
          showToast('请先输入或载入需要生成图片的内容');
          return;
        }
        btnDownloadCard.disabled = true;
        try {
          for (let i = 0; i < stages.length; i++) {
            await downloadSingleStage(stages[i], i + 1, stages.length);
            if (stages.length > 1 && i < stages.length - 1) {
              await new Promise(r => setTimeout(r, 220));
            }
          }
          const { ext, scale } = parseFormatSelection();
          const fmtDesc = ext === 'svg' ? '无损 SVG 矢量图' : (scale + 'x 超清 PNG');
          showToast(stages.length > 1 ? ('已批量导出全部 ' + stages.length + ' 张 ' + fmtDesc) : ('已导出无水印 ' + fmtDesc));
        } catch (err) {
          showToast('导出失败：' + (err && err.message ? err.message : '请使用现代浏览器访问'));
        } finally {
          btnDownloadCard.disabled = false;
        }
      });

      inputArea.addEventListener('paste', (e) => {
        if (!e.clipboardData) return;
        const html = e.clipboardData.getData('text/html');
        const plain = e.clipboardData.getData('text/plain');
        if (html && plain) {
          e.preventDefault();
          lastHtmlClipboard = html;
          lastPlainForHtml = plain;
          inputArea.value = plain;
          runTransform(true);
        } else {
          lastHtmlClipboard = '';
          lastPlainForHtml = '';
          setTimeout(() => runTransform(true), 0);
        }
      });

      document.addEventListener('paste', (e) => {
        if (document.activeElement === inputArea || document.activeElement === inpHeaderTitle || document.activeElement === inpFooterSign) return;
        if (!e.clipboardData) return;
        e.preventDefault();
        const html = e.clipboardData.getData('text/html') || '';
        const plain = e.clipboardData.getData('text/plain') || '';
        lastHtmlClipboard = html;
        lastPlainForHtml = plain;
        inputArea.value = plain;
        runTransform(true);
      });

      inputArea.addEventListener('input', () => {
        if (inputArea.value !== lastPlainForHtml) {
          lastHtmlClipboard = '';
          lastPlainForHtml = '';
        }
        runTransform(false);
      });

      btnPasteClean.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.read) {
            const items = await navigator.clipboard.read();
            let html = '';
            let plain = '';
            for (const item of items) {
              if (item.types.includes('text/html')) {
                const blob = await item.getType('text/html');
                html = await blob.text();
              }
              if (item.types.includes('text/plain')) {
                const blob = await item.getType('text/plain');
                plain = await blob.text();
              }
            }
            if (plain || html) {
              lastHtmlClipboard = html;
              lastPlainForHtml = plain;
              inputArea.value = plain;
              runTransform(false);
              if (activeMode === 'plain' && outputArea.value) {
                await copyTextToClipboard(outputArea.value, '已读取剪贴板、完成清洗并写回剪贴板');
              } else if (activeMode === 'card') {
                showToast('已读取剪贴板并生成高清公式卡片预览');
              }
              return;
            }
          }
          const text = await navigator.clipboard.readText();
          lastHtmlClipboard = '';
          lastPlainForHtml = '';
          inputArea.value = text;
          runTransform(false);
          if (activeMode === 'plain' && outputArea.value) {
            await copyTextToClipboard(outputArea.value, '已读取剪贴板、完成清洗并写回剪贴板');
          }
        } catch (_) {
          inputArea.focus();
          showToast('请直接按 Ctrl + V 粘贴剪贴板内容');
        }
      });

      btnCopyText.addEventListener('click', () => {
        if (!outputArea.value) {
          showToast('当前没有可复制的内容');
          return;
        }
        copyTextToClipboard(outputArea.value);
      });

      btnClear.addEventListener('click', () => {
        lastHtmlClipboard = '';
        lastPlainForHtml = '';
        sampleSelector.value = '';
        inputArea.value = '';
        runTransform(false);
        inputArea.focus();
      });

      function loadSampleByKey(key) {
        if (!key || !SAMPLES[key]) return;
        sampleSelector.value = key;
        lastHtmlClipboard = '';
        lastPlainForHtml = '';
        inputArea.value = SAMPLES[key];

        if (key === 'purePptFormula') {
          switchOutputMode('formula', false);
        } else if (key === 'cardShowcase') {
          optPosterMath.checked = false;
          optSplitSlides.checked = false;
          syncRatioButtons('auto');
          optWidthRange.value = '640';
          widthRangeVal.textContent = '640px';
          if (activeMode !== 'formula') {
            switchOutputMode('card', false);
          }
        } else if (key === 'multiCarousel') {
          optPosterMath.checked = false;
          optSplitSlides.checked = true;
          syncRatioButtons('3:4');
          optWidthRange.value = '480';
          widthRangeVal.textContent = '480px';
          activeCardTheme = 'grid-notebook';
          optShowChrome.checked = true;
          renderThemePills();
          switchOutputMode('card', false);
        } else if (key === 'posterFormula') {
          optPosterMath.checked = true;
          optSplitSlides.checked = false;
          syncRatioButtons('auto');
          optWidthRange.value = '660';
          widthRangeVal.textContent = '660px';
          switchOutputMode('card', false);
        } else {
          optPosterMath.checked = false;
          optSplitSlides.checked = false;
          switchOutputMode('plain', false);
        }
        runTransform(false);
        savePrefs();
        showToast('已载入演示样例');
      }

      sampleSelector.addEventListener('change', () => {
        loadSampleByKey(sampleSelector.value);
      });

      [cardEmptyHint, formulaEmptyHint].forEach(container => {
        container.querySelectorAll('[data-quick-sample]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (container === formulaEmptyHint && btn.dataset.quickSample === 'cardShowcase') {
              activeMode = 'formula';
            }
            loadSampleByKey(btn.dataset.quickSample);
          });
        });
      });

      // 左侧选中公式局部上色快捷交互（保持 textarea 选区不丢失）
      colorHighlightBar.querySelectorAll('[data-hl-color]').forEach(dot => {
        dot.addEventListener('mousedown', (e) => e.preventDefault());
        dot.addEventListener('click', () => {
          const hex = dot.getAttribute('data-hl-color');
          const start = inputArea.selectionStart;
          const end = inputArea.selectionEnd;
          if (start === end) {
            showToast('请先在左侧输入框中用鼠标框选需要上色的公式片段');
            inputArea.focus();
            return;
          }
          const selected = inputArea.value.slice(start, end);
          const existingMatch = selected.match(/^\\textcolor\{[^}]*\}\{([\s\S]*)\}$/);
          const innerBody = existingMatch ? existingMatch[1] : selected;
          const wrapped = '\\textcolor{' + hex + '}{' + innerBody + '}';
          inputArea.value = inputArea.value.slice(0, start) + wrapped + inputArea.value.slice(end);
          inputArea.focus();
          inputArea.setSelectionRange(start, start + wrapped.length);
          lastHtmlClipboard = '';
          lastPlainForHtml = '';
          runTransform(false);
          showToast('已为选中公式片段添加重点高亮色');
        });
      });

      btnClearHighlight.addEventListener('mousedown', (e) => e.preventDefault());
      btnClearHighlight.addEventListener('click', () => {
        const unwrapRe = /\\textcolor\{[^}]*\}\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g;
        const start = inputArea.selectionStart;
        const end = inputArea.selectionEnd;
        if (start !== end) {
          const sub = inputArea.value.slice(start, end);
          const cleanedSub = sub.replace(unwrapRe, '$1');
          inputArea.value = inputArea.value.slice(0, start) + cleanedSub + inputArea.value.slice(end);
          inputArea.focus();
          inputArea.setSelectionRange(start, start + cleanedSub.length);
        } else {
          if (!inputArea.value.includes('\\textcolor')) {
            showToast('当前文本中没有 \\textcolor 上色标记');
            return;
          }
          let cur = inputArea.value;
          for (let pass = 0; pass < 3; pass++) cur = cur.replace(unwrapRe, '$1');
          inputArea.value = cur;
        }
        lastHtmlClipboard = '';
        lastPlainForHtml = '';
        runTransform(false);
        showToast('已清除公式局部上色标记');
      });

      // 纯净公式图工坊偏好控件绑定
      formulaBgSeg.querySelectorAll('.mini-seg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          formulaBg = btn.dataset.fbg;
          syncFormulaBgButtons();
          savePrefs();
          renderFormulaStudio();
        });
      });

      formulaColorSeg.querySelectorAll('.fg-color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
          formulaFg = dot.dataset.ffg;
          syncFormulaFgButtons();
          savePrefs();
          renderFormulaStudio();
        });
      });

      [optFormulaFontSize, optFormulaPadding, optLatexFormat, optOnlyBlockFormula, optFormulaScale].forEach(el => {
        el.addEventListener('change', () => {
          savePrefs();
          renderFormulaStudio();
        });
      });

      btnDownloadAllFormulas.addEventListener('click', async () => {
        const stages = Array.from(formulaItemsList.querySelectorAll('.pure-formula-stage'));
        if (stages.length === 0) {
          showToast('请先输入包含公式的内容');
          return;
        }
        btnDownloadAllFormulas.disabled = true;
        try {
          for (let i = 0; i < stages.length; i++) {
            await downloadPureFormulaStage(stages[i], i + 1, stages.length);
            if (stages.length > 1 && i < stages.length - 1) {
              await new Promise(r => setTimeout(r, 200));
            }
          }
          const { ext, scale } = parseFormulaExportScale();
          const desc = ext === 'svg' ? '无损 SVG 矢量公式图' : (scale + 'x 超清纯净公式 PNG');
          showToast(stages.length > 1 ? ('已批量下载全部 ' + stages.length + ' 张 ' + desc) : ('已下载 ' + desc));
        } catch (err) {
          showToast('下载失败：' + (err && err.message ? err.message : '请重试'));
        } finally {
          btnDownloadAllFormulas.disabled = false;
        }
      });

      optRemoveEmptyLines.addEventListener('change', () => {
        optCardCompactLines.checked = optRemoveEmptyLines.checked;
        savePrefs();
        runTransform(false);
      });

      optCardCompactLines.addEventListener('change', () => {
        optRemoveEmptyLines.checked = optCardCompactLines.checked;
        savePrefs();
        runTransform(false);
      });

      [optAutoCopy, optRemoveSpaces, optPreferHtml, optSubscript, optSpacing].forEach(el => {
        el.addEventListener('change', () => {
          savePrefs();
          runTransform(false);
        });
      });

      optWidthRange.addEventListener('input', () => {
        widthRangeVal.textContent = optWidthRange.value + 'px';
        renderCardPreview();
      });
      optWidthRange.addEventListener('change', () => savePrefs());

      optFontSizeRange.addEventListener('input', () => {
        fontSizeVal.textContent = optFontSizeRange.value + 'px';
        renderCardPreview();
      });
      optFontSizeRange.addEventListener('change', () => savePrefs());

      [
        optCardBackdrop, optAspectRatio, optSplitSlides, optShowChrome, optPosterMath,
        optCardPadding, optFontFamily, optCodeTheme, optShowPageNum, optExportFormat
      ].forEach(el => {
        el.addEventListener('change', () => {
          savePrefs();
          renderCardPreview();
        });
      });

      [inpHeaderTitle, inpFooterSign].forEach(el => {
        el.addEventListener('input', () => {
          savePrefs();
          renderCardPreview();
        });
      });

      window.addEventListener('resize', () => {
        if (activeMode === 'card' && inputArea.value.trim()) {
          slidesContainer.querySelectorAll('.mc-body').forEach(bodyEl => {
            MathCardRenderer.enhanceRenderedCardDom(bodyEl, window.hljs);
          });
        }
      });
    })();
  </script>
</body>
</html>
`;

const outPath = path.join(dir, 'index.html');
const finalHtml = htmlTemplate
  .replace('__FAVICON_DATA_URI__', () => faviconDataUri)
  .replace('__CLEANER_CODE__', () => cleanerCode)
  .replace('__CARD_RENDERER_CODE__', () => cardRendererCode);
fs.writeFileSync(outPath, finalHtml, 'utf8');
console.log('Successfully built Bento Studio 3.0 index.html:', outPath);
