/**
 * 构建 MathClean 公网双视图 2.0 完整版 index.html
 * 融合：纯文本乱码清洗 + 14 套分类卡片主题 + 版式微调抽屉 + --- 多卡拆分 + PNG/SVG 无损导出
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const dir = __dirname;
const cleanerCode = fs.readFileSync(path.join(dir, 'cleaner.js'), 'utf8');
const cardRendererCode = fs.readFileSync(path.join(dir, 'card-renderer.js'), 'utf8');

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#4f46e5"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#g)"/>
  <path d="M20 22 L32 13 L44 22" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M20 30 H42 L20 50 H43" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M50 11 L51.8 16.2 L57 18 L51.8 19.8 L50 25 L48.2 19.8 L43 18 L48.2 16.2 Z" fill="#fde047"/>
</svg>`;

const faviconDataUri = 'data:image/svg+xml,' + encodeURIComponent(faviconSvg.replace(/\s+/g, ' ').trim());

const htmlTemplate = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MathClean · AI 公式乱码清洗 &amp; 多主题 Markdown 公式卡片工坊</title>
  <meta name="description" content="一键消除 ChatGPT、Claude、Gemini、DeepSeek 网页复制数学公式的双倍重影与断行乱码，支持转为干净纯文本 Unicode，或使用 14 套高颜值主题将 Markdown 与公式导出为高清 PNG / SVG 知识卡片。" />
  <meta property="og:title" content="MathClean · AI 公式乱码清洗 &amp; 14 主题公式卡片工坊" />
  <meta property="og:description" content="粘贴一次，既可复制干净纯文本 Unicode，也可一键生成方格演草本、苹果备忘录、波普粗野、暖陶人文、学术三线表等 14 套主题高清公式卡片，支持 --- 多卡拆分与 PNG/SVG 零水印导出。" />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="#2563eb" />
  <link rel="icon" type="image/svg+xml" href="${faviconDataUri}" />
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
    :root, html[data-theme="light"] {
      --bg: #f8fafc;
      --bg-glow-1: rgba(37, 99, 235, 0.08);
      --bg-glow-2: rgba(99, 102, 241, 0.07);
      --surface: #ffffff;
      --surface-glass: rgba(255, 255, 255, 0.88);
      --surface-subtle: #f1f5f9;
      --surface-hover: #e2e8f0;
      --border: #e2e8f0;
      --border-strong: #cbd5e1;
      --border-focus: #3b82f6;
      --focus-ring: rgba(59, 130, 246, 0.16);
      --text: #0f172a;
      --text-secondary: #334155;
      --text-muted: #64748b;
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --primary-grad: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%);
      --primary-soft: #eff6ff;
      --primary-soft-border: #bfdbfe;
      --success: #059669;
      --success-bg: #ecfdf5;
      --success-border: #a7f3d0;
      --badge-bg: #eef2ff;
      --badge-text: #4338ca;
      --demo-bg: #f1f5f9;
      --demo-code: #475569;
      --checker-a: #f1f5f9;
      --checker-b: #e6ecf5;
      --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.02);
      --shadow-md: 0 10px 30px -10px rgba(15, 23, 42, 0.07), 0 4px 12px -4px rgba(15, 23, 42, 0.03);
      --shadow-btn: 0 4px 12px rgba(37, 99, 235, 0.22);
      --radius-lg: 16px;
      --radius-md: 12px;
      --radius-sm: 8px;
      --font-sans: "Inter", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, -apple-system, sans-serif;
      --font-serif: "Cambria", "Georgia", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
      --font-math-text: "Segoe UI", "Cambria Math", "STIX Two Math", "PingFang SC", "Microsoft YaHei", sans-serif;
      --font-mono: "JetBrains Mono", "Cascadia Code", "SFMono-Regular", "Consolas", monospace;
    }

    html[data-theme="dark"] {
      --bg: #090d16;
      --bg-glow-1: rgba(59, 130, 246, 0.14);
      --bg-glow-2: rgba(129, 140, 248, 0.10);
      --surface: #111827;
      --surface-glass: rgba(17, 24, 39, 0.86);
      --surface-subtle: #1e293b;
      --surface-hover: #334155;
      --border: #1f2937;
      --border-strong: #334155;
      --border-focus: #60a5fa;
      --focus-ring: rgba(96, 165, 250, 0.18);
      --text: #f8fafc;
      --text-secondary: #cbd5e1;
      --text-muted: #94a3b8;
      --primary: #3b82f6;
      --primary-hover: #60a5fa;
      --primary-grad: linear-gradient(135deg, #2563eb 0%, #6366f1 100%);
      --primary-soft: rgba(59, 130, 246, 0.14);
      --primary-soft-border: rgba(96, 165, 250, 0.3);
      --success: #34d399;
      --success-bg: rgba(16, 185, 129, 0.14);
      --success-border: rgba(52, 211, 153, 0.35);
      --badge-bg: rgba(99, 102, 241, 0.18);
      --badge-text: #c7d2fe;
      --demo-bg: #1e293b;
      --demo-code: #cbd5e1;
      --checker-a: #0d1321;
      --checker-b: #151e30;
      --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
      --shadow-md: 0 14px 34px -10px rgba(0, 0, 0, 0.5);
      --shadow-btn: 0 4px 14px rgba(37, 99, 235, 0.35);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: var(--font-sans);
      background-color: var(--bg);
      background-image:
        radial-gradient(ellipse 60% 38% at 18% 0%, var(--bg-glow-1), transparent),
        radial-gradient(ellipse 55% 35% at 82% 0%, var(--bg-glow-2), transparent);
      background-attachment: fixed;
      color: var(--text);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      padding: 16px 22px;
      gap: 13px;
      transition: background-color 0.2s ease, color 0.2s ease;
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

    /* 顶栏品牌区 */
    header {
      max-width: 1520px;
      width: 100%;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand-wrap {
      display: flex;
      align-items: center;
      gap: 13px;
    }

    .brand-logo {
      width: 40px;
      height: 40px;
      border-radius: 11px;
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);
      flex-shrink: 0;
      display: block;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .brand-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 9px;
    }

    .brand-text h1 {
      font-size: 1.18rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.72rem;
      font-weight: 600;
      padding: 2px 9px;
      border-radius: 999px;
      background: var(--badge-bg);
      color: var(--badge-text);
    }

    .brand-sub {
      font-size: 0.81rem;
      color: var(--text-muted);
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .demo-Showcase {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 11px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      font-size: 0.76rem;
      color: var(--text-muted);
    }

    .demo-Showcase code {
      font-family: var(--font-math-text);
      padding: 1px 6px;
      border-radius: 5px;
      background: var(--demo-bg);
      color: var(--demo-code);
      font-size: 0.78rem;
    }

    .demo-Showcase .demo-clean {
      background: var(--primary-soft);
      color: var(--primary);
      font-weight: 600;
    }

    @media (max-width: 1100px) {
      .demo-Showcase { display: none; }
    }

    .icon-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      transition: all 0.16s ease;
    }

    .icon-btn:hover {
      background: var(--surface-subtle);
      border-color: var(--border-strong);
      color: var(--text);
    }

    html[data-theme="dark"] .icon-sun { display: block; }
    html[data-theme="dark"] .icon-moon { display: none; }
    html:not([data-theme="dark"]) .icon-sun { display: none; }
    html:not([data-theme="dark"]) .icon-moon { display: block; }

    /* 主操作栏 */
    .toolbar {
      max-width: 1520px;
      width: 100%;
      margin: 0 auto;
      background: var(--surface-glass);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 9px 14px;
      box-shadow: var(--shadow-md);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .btn-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    button, select, input[type="text"] {
      font-family: inherit;
      font-size: 0.83rem;
      border-radius: var(--radius-sm);
      transition: all 0.15s ease;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-secondary);
      box-shadow: var(--shadow-sm);
    }

    .btn:hover:not(:disabled) {
      background: var(--surface-subtle);
      color: var(--text);
    }

    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .btn-primary {
      background: var(--primary-grad);
      border-color: transparent;
      color: #ffffff;
      box-shadow: var(--shadow-btn);
    }

    .btn-primary:hover:not(:disabled) {
      filter: brightness(1.06);
      color: #ffffff;
    }

    .btn-accent {
      background: var(--primary-soft);
      border-color: var(--primary-soft-border);
      color: var(--primary);
      box-shadow: none;
    }

    .btn-accent:hover:not(:disabled) {
      border-color: var(--primary);
      color: var(--primary);
    }

    .btn-accent.active-drawer {
      background: var(--primary);
      border-color: var(--primary);
      color: #ffffff;
    }

    .btn-accent.copied {
      background: var(--success-bg);
      border-color: var(--success-border);
      color: var(--success);
    }

    .select-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .select-wrap .select-icon {
      position: absolute;
      left: 10px;
      pointer-events: none;
      color: var(--text-muted);
    }

    .select-with-icon {
      padding: 7px 10px 7px 30px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-secondary);
      font-weight: 500;
      outline: none;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
    }

    .options-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 11px;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .opt-item {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      user-select: none;
    }

    .opt-item input[type="checkbox"] {
      width: 14px;
      height: 14px;
      accent-color: var(--primary);
      cursor: pointer;
    }

    .opt-select, .opt-input {
      padding: 4px 8px;
      border: 1px solid var(--border);
      background: var(--surface-subtle);
      color: var(--text);
      font-size: 0.79rem;
      outline: none;
    }

    .opt-input {
      width: 132px;
    }

    .opt-select:focus, .opt-input:focus {
      border-color: var(--border-focus);
      box-shadow: 0 0 0 2px var(--focus-ring);
    }

    input[type="range"] {
      accent-color: var(--primary);
      cursor: pointer;
      height: 5px;
    }

    /* 双栏主编辑工作台 */
    main {
      max-width: 1520px;
      width: 100%;
      margin: 0 auto;
      flex: 1;
      display: grid;
      grid-template-columns: minmax(340px, 41%) minmax(460px, 59%);
      gap: 15px;
      min-height: 560px;
    }

    @media (max-width: 980px) {
      body { padding: 10px; }
      main { grid-template-columns: 1fr; min-height: auto; }
      textarea { min-height: 240px; }
    }

    .pane {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-md);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .pane-left:focus-within {
      border-color: var(--border-focus);
      box-shadow: var(--shadow-md), 0 0 0 3px var(--focus-ring);
    }

    .pane-header {
      padding: 8px 14px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 46px;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .pane-title {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }

    .pane-title .icon { color: var(--primary); }

    .pane-meta {
      font-weight: 500;
      font-size: 0.75rem;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .channel-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 600;
      background: var(--primary-soft);
      color: var(--primary);
      border: 1px solid var(--primary-soft-border);
    }

    .mode-tabs {
      display: inline-flex;
      background: var(--bg);
      padding: 3px;
      border-radius: 10px;
      border: 1px solid var(--border);
      gap: 2px;
    }

    .mode-tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 7px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mode-tab:hover { color: var(--text); }

    .mode-tab.active {
      background: var(--surface);
      color: var(--primary);
      box-shadow: var(--shadow-sm);
    }

    textarea {
      flex: 1;
      width: 100%;
      border: none;
      outline: none;
      resize: none;
      padding: 16px 18px;
      background: transparent;
      color: var(--text);
      font-family: var(--font-math-text);
      font-size: 0.95rem;
      line-height: 1.72;
    }

    textarea::placeholder {
      color: var(--text-muted);
      opacity: 0.72;
    }

    /* =========================================================================
       图片卡片工坊 2.0：分类主题画廊 + 折叠版式抽屉 + 多卡画布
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

    .card-controls-bar {
      padding: 9px 14px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .cat-and-actions-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .cat-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .cat-tab {
      padding: 3px 9px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
    }

    .cat-tab:hover {
      color: var(--text);
      background: var(--surface-subtle);
    }

    .cat-tab.active {
      background: var(--primary-soft);
      color: var(--primary);
      border-color: var(--primary-soft-border);
    }

    .theme-pills {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 3px;
      scrollbar-width: thin;
    }

    .theme-pills::-webkit-scrollbar { height: 5px; }
    .theme-pills::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 999px; }

    .theme-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface-subtle);
      color: var(--text-secondary);
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .theme-pill:hover {
      border-color: var(--border-strong);
      color: var(--text);
    }

    .theme-pill.active {
      background: var(--primary-soft);
      border-color: var(--primary);
      color: var(--primary);
      box-shadow: 0 1px 4px rgba(37, 99, 235, 0.14);
    }

    .theme-dot {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      border: 1px solid rgba(128, 128, 128, 0.32);
      flex-shrink: 0;
    }

    .card-quick-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.78rem;
      color: var(--text-secondary);
    }

    .card-toggles {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .card-export-btns {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .btn-sm {
      padding: 5px 10px;
      font-size: 0.78rem;
      border-radius: 7px;
    }

    /* 可折叠版式与落款微调抽屉 */
    .style-drawer {
      display: none;
      padding: 10px 14px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px 16px;
      font-size: 0.78rem;
      color: var(--text-secondary);
    }

    .style-drawer.open {
      display: grid;
    }

    .drawer-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .drawer-field label {
      white-space: nowrap;
      color: var(--text-muted);
      font-weight: 500;
    }

    .range-wrap {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: 1;
      justify-content: flex-end;
    }

    .range-val {
      font-family: var(--font-mono);
      font-size: 0.74rem;
      min-width: 42px;
      text-align: right;
      color: var(--text);
    }

    /* 预览滚动视口（点阵+棋盘格柔和底） */
    .card-viewport {
      flex: 1;
      overflow: auto;
      padding: 24px 18px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
      background-color: var(--checker-a);
      background-image: radial-gradient(var(--border-strong) 1px, transparent 1px);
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
    }

    .card-empty-hint {
      margin: auto;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.88rem;
      padding: 44px 20px;
      line-height: 1.75;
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

    /* 多卡模式下单张悬浮快捷操作条（位于截图目标外部，绝不污染导出图） */
    .slide-hover-bar {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 10;
      display: flex;
      gap: 6px;
      padding: 4px;
      border-radius: 9px;
      background: rgba(15, 23, 42, 0.72);
      backdrop-filter: blur(8px);
      opacity: 0;
      transition: opacity 0.16s ease;
    }

    .slide-item-wrap:hover .slide-hover-bar {
      opacity: 1;
    }

    .slide-mini-btn {
      border: none;
      background: transparent;
      color: #f8fafc;
      font-size: 0.73rem;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 6px;
      cursor: pointer;
    }

    .slide-mini-btn:hover {
      background: rgba(255, 255, 255, 0.18);
    }

    /* 真正被截图导出的舞台节点 .capture-stage */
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

    /* 页脚统计与隐私标识 */
    footer {
      max-width: 1520px;
      width: 100%;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-size: 0.78rem;
      color: var(--text-muted);
      padding: 2px 4px;
    }

    .stats-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      font-size: 0.75rem;
    }

    .stat-chip strong {
      color: var(--text);
      font-family: var(--font-mono);
    }

    .privacy-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--text-secondary);
      font-weight: 500;
    }
    .privacy-pill .icon { color: var(--success); }

    kbd {
      font-family: var(--font-mono);
      font-size: 0.71rem;
      padding: 1px 6px;
      border-radius: 5px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-secondary);
    }

    .toast {
      position: fixed;
      top: 18px;
      left: 50%;
      transform: translateX(-50%) translateY(-24px);
      background: var(--surface);
      color: var(--success);
      border: 1px solid var(--success-border);
      padding: 8px 18px;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: var(--shadow-md);
      opacity: 0;
      pointer-events: none;
      transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 1000;
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  </style>
</head>
<body>

  <div id="toast" class="toast" role="status" aria-live="polite">
    <svg class="icon" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
    <span id="toastText">操作成功</span>
  </div>

  <header>
    <div class="brand-wrap">
      <svg class="brand-logo" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#4f46e5"/>
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#logoGrad)"/>
        <path d="M20 22 L32 13 L44 22" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20 30 H42 L20 50 H43" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M50 11 L51.8 16.2 L57 18 L51.8 19.8 L50 25 L48.2 19.8 L43 18 L48.2 16.2 Z" fill="#fde047"/>
      </svg>

      <div class="brand-text">
        <div class="brand-title-row">
          <h1>MathClean · AI 公式乱码清洗 &amp; 知识卡片工坊</h1>
          <span class="badge">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
            纯文本清洗 · 14 主题卡片 · 多卡拆分
          </span>
        </div>
        <p class="brand-sub">粘贴网页复制乱码、Markdown 或数学公式：既可一键转干净纯文本，也可生成手账、杂志、波普、学术等多主题 PNG / SVG 卡片</p>
      </div>
    </div>

    <div class="header-right">
      <div class="demo-Showcase" title="清洗前后效果直观对比">
        <code>𝑢u · z↵^ · μ↵B</code>
        <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        <code class="demo-clean">u · ẑ · μ_B</code>
      </div>

      <button id="btnTheme" class="icon-btn" title="切换网站亮色 / 暗色外观" aria-label="切换网站主题">
        <svg class="icon icon-sun" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
        </svg>
        <svg class="icon icon-moon" viewBox="0 0 24 24">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
        </svg>
      </button>
    </div>
  </header>

  <section class="toolbar">
    <div class="btn-group">
      <button id="btnPasteClean" class="btn btn-primary" title="读取剪贴板，自动完成纯文本清洗与公式卡片渲染">
        <svg class="icon" viewBox="0 0 24 24">
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
          <path d="M13 10 9 15h5l-1 5 4-5h-5l1-5z"/>
        </svg>
        粘贴剪贴板并转换
      </button>

      <button id="btnCopyText" class="btn btn-accent" title="复制清洗后的纯文本 Unicode">
        <svg id="iconCopyDefault" class="icon" viewBox="0 0 24 24">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
        </svg>
        <svg id="iconCopyDone" class="icon" viewBox="0 0 24 24" style="display:none;">
          <path d="M20 6 9 17l-5-5"/>
        </svg>
        <span id="btnCopyLabel">复制纯文本</span>
      </button>

      <div class="select-wrap">
        <svg class="icon icon-sm select-icon" viewBox="0 0 24 24">
          <path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>
        </svg>
        <select id="sampleSelector" class="select-with-icon" aria-label="载入示例">
          <option value="">载入演示样例...</option>
          <option value="benchmark">样例 1：真实网页复制重影乱码还原</option>
          <option value="cardShowcase">样例 2：Markdown + 公式 + 代码 + 三线表</option>
          <option value="multiCarousel">样例 3：小红书多页公式卡片 (--- 横线拆分)</option>
          <option value="posterFormula">样例 4：单条核心公式海报特写 (适合贴 PPT)</option>
          <option value="advanced">样例 5：分式、上下标、求和与根式乱码</option>
        </select>
      </div>

      <button id="btnClear" class="btn" title="清空输入与输出">
        <svg class="icon" viewBox="0 0 24 24">
          <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
        </svg>
        清空
      </button>
    </div>

    <div id="plainPrefsGroup" class="options-group">
      <label class="opt-item" title="在纯文本视图下按 Ctrl+V 粘贴后，自动将干净纯文本写回剪贴板">
        <input type="checkbox" id="optAutoCopy" checked />
        粘贴自动复制文本
      </label>
      <label class="opt-item" title="清除段落之间的所有空白行，使粘贴进 PPT / Word / 微信的文本更紧凑">
        <input type="checkbox" id="optRemoveEmptyLines" />
        去除空行
      </label>
      <label class="opt-item" title="直接从浏览器网页复制粘贴时，优先提取原始 KaTeX/MathJax 结构">
        <input type="checkbox" id="optPreferHtml" checked />
        网页富文本优先
      </label>
      <label class="opt-item">
        下标：
        <select id="optSubscript" class="opt-select">
          <option value="smart">智能一致 (z_ctx / x₁)</option>
          <option value="underscore">全用下划线 (x_1, z_ctx)</option>
        </select>
      </label>
      <label class="opt-item">
        间距：
        <select id="optSpacing" class="opt-select">
          <option value="spaced">标准单空格 (a = b − c)</option>
          <option value="compact">紧凑无空格 (a=b−c)</option>
        </select>
      </label>
    </div>
  </section>

  <main>
    <!-- 左侧统一输入区 -->
    <div class="pane pane-left">
      <div class="pane-header">
        <span class="pane-title">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          输入内容（网页乱码 / Markdown / LaTeX / 用 --- 分页）
        </span>
        <span id="inputMeta" class="pane-meta">0 行 · 0 字符</span>
      </div>
      <textarea
        id="inputArea"
        spellcheck="false"
        placeholder="在此输入或按 Ctrl+V 粘贴：&#10;1. 从 ChatGPT / Claude / Gemini / DeepSeek 网页框选复制的公式乱码文本&#10;2. 含 $...$ / $$...$$ 公式、表格、代码块的 Markdown（用独立一行 --- 可拆分为多张连续卡片！）&#10;3. 单条裸 LaTeX 公式，一键生成贴入 PPT 的无水印高清公式卡片或 SVG 矢量图"
      ></textarea>
    </div>

    <!-- 右侧双模式输出区 -->
    <div class="pane">
      <div class="pane-header">
        <div class="mode-tabs" role="tablist" aria-label="输出视图模式">
          <button id="tabPlainMode" class="mode-tab active" role="tab" aria-selected="true">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
            纯文本 Unicode
          </button>
          <button id="tabCardMode" class="mode-tab" role="tab" aria-selected="false">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            精美图片卡片 (14 主题)
          </button>
        </div>

        <div class="pane-meta">
          <span id="channelBadge" class="channel-pill">等待输入</span>
          <span id="outputMeta">0 行 · 0 字符</span>
        </div>
      </div>

      <!-- 视图 A：纯文本输出 -->
      <textarea
        id="outputArea"
        readonly
        spellcheck="false"
        placeholder="清洗后的高可读性纯文本 Unicode 将实时呈现在这里（可直接粘贴至 Word / PPT 文本框 / 微信）..."
      ></textarea>

      <!-- 视图 B：多主题 Markdown & 公式图片工坊 2.0 -->
      <div id="cardStudioWrap" class="card-studio-wrap">
        <div class="card-controls-bar">
          <!-- 第一行：主题分类筛选 + 展开高级版式抽屉 + 导出按钮组 -->
          <div class="cat-and-actions-row">
            <div id="categoryTabsContainer" class="cat-tabs" role="tablist" aria-label="主题风格分类"></div>

            <div class="card-export-btns">
              <button id="btnToggleDrawer" class="btn btn-accent btn-sm" title="调整字体、字号、宽度滑块、代码框深浅与页眉页脚署名">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>
                版式微调
              </button>

              <select id="optExportFormat" class="opt-select" title="选择导出图片格式与清晰度">
                <option value="png-2">PNG (2x 高清)</option>
                <option value="png-3">PNG (3x 印刷超清)</option>
                <option value="svg">SVG (无损矢量图)</option>
              </select>

              <button id="btnCopyCardImg" class="btn btn-accent btn-sm" title="复制首张高清图片到剪贴板，可直接 Ctrl+V 粘贴到微信/飞书/PPT">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span id="copyCardImgLabel">复制图片</span>
              </button>

              <button id="btnDownloadCard" class="btn btn-primary btn-sm" title="下载无水印高清图片">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span id="downloadCardLabel">下载图片</span>
              </button>
            </div>
          </div>

          <!-- 第二行：14 套主题色卡横向画廊 -->
          <div id="themePillsContainer" class="theme-pills" aria-label="选择卡片主题"></div>

          <!-- 第三行：高频快捷开关 -->
          <div class="card-quick-bar">
            <div class="card-toggles">
              <label class="opt-item">
                衬底：
                <select id="optCardBackdrop" class="opt-select">
                  <option value="auto">主题推荐衬底</option>
                  <option value="none">透明无外框 (适合贴 PPT)</option>
                  <option value="aurora">极光蓝紫渐变</option>
                  <option value="ocean">深海青蓝渐变</option>
                  <option value="mint">清晨薄荷渐变</option>
                  <option value="sunset">落日暖霞渐变</option>
                  <option value="pop-yellow">波普撞色明黄</option>
                  <option value="terracotta-mist">暖陶莫兰迪</option>
                  <option value="midnight">深空暗夜衬底</option>
                </select>
              </label>

              <label class="opt-item">
                画幅：
                <select id="optAspectRatio" class="opt-select">
                  <option value="auto">长图自适应</option>
                  <option value="3:4">小红书竖版 (3:4)</option>
                  <option value="1:1">方形卡片 (1:1)</option>
                </select>
              </label>

              <label class="opt-item" title="将 Markdown 中的独立 --- 分隔线自动切分为多张连续卡片">
                <input type="checkbox" id="optSplitSlides" />
                按 <code>---</code> 拆分多卡
              </label>

              <label class="opt-item" title="显示主题专属顶栏装饰（如备忘录栏、装订线圈孔、终端栏或窗口圆点）">
                <input type="checkbox" id="optShowChrome" checked />
                主题顶栏
              </label>

              <label class="opt-item" title="放大并居中排版数学公式，适合制作独立公式贴片">
                <input type="checkbox" id="optPosterMath" />
                公式特写
              </label>
            </div>
          </div>
        </div>

        <!-- 可折叠高级版式与署名微调抽屉（吸收 MarkShot Pro + MD2Card 精髓） -->
        <div id="styleDrawer" class="style-drawer">
          <div class="drawer-field">
            <label for="optWidthRange">卡片宽度</label>
            <div class="range-wrap">
              <input type="range" id="optWidthRange" min="400" max="1040" step="20" value="660" />
              <span id="widthRangeVal" class="range-val">660px</span>
            </div>
          </div>

          <div class="drawer-field">
            <label for="optFontSizeRange">正文字号</label>
            <div class="range-wrap">
              <input type="range" id="optFontSizeRange" min="14" max="22" step="1" value="16" />
              <span id="fontSizeVal" class="range-val">16px</span>
            </div>
          </div>

          <div class="drawer-field">
            <label for="optCardPadding">卡片边距</label>
            <select id="optCardPadding" class="opt-select">
              <option value="compact">紧凑边距</option>
              <option value="standard" selected>标准边距</option>
              <option value="spacious">宽裕杂志留白</option>
            </select>
          </div>

          <div class="drawer-field">
            <label for="optFontFamily">正文字体</label>
            <select id="optFontFamily" class="opt-select">
              <option value="auto">跟随主题默认</option>
              <option value="sans">现代无衬线 (Sans)</option>
              <option value="serif">优雅学术衬线 (Serif)</option>
              <option value="mono">极客等宽 (Mono)</option>
            </select>
          </div>

          <div class="drawer-field">
            <label for="optCodeTheme">代码配色</label>
            <select id="optCodeTheme" class="opt-select">
              <option value="auto">跟随卡片主题</option>
              <option value="one-dark">Atom One Dark (深色框)</option>
              <option value="github-light">GitHub Light (浅色框)</option>
            </select>
          </div>

          <div class="drawer-field">
            <label class="opt-item" title="多张卡片拆分模式下在右下角显示 01 / 03 页码">
              <input type="checkbox" id="optShowPageNum" checked />
              多卡显示页码
            </label>
          </div>

          <div class="drawer-field">
            <label for="inpHeaderTitle">页眉标题</label>
            <input type="text" id="inpHeaderTitle" class="opt-input" placeholder="选填，如：推导笔记" maxlength="40" />
          </div>

          <div class="drawer-field">
            <label for="inpFooterSign">页脚署名</label>
            <input type="text" id="inpFooterSign" class="opt-input" placeholder="选填，留空无水印" maxlength="50" />
          </div>
        </div>

        <!-- 可滚动卡片画布预览区（支持单卡与多卡流） -->
        <div id="cardViewport" class="card-viewport">
          <div id="cardEmptyHint" class="card-empty-hint">
            在左侧输入或粘贴 Markdown、LaTeX 公式或 AI 网页复制的文字，<br/>或点击顶部「载入演示样例」体验 14 套精美主题与 <code>---</code> 多卡拆分
          </div>

          <div id="slidesContainer" class="slides-stack" style="display:none;"></div>
        </div>
      </div>
    </div>
  </main>

  <footer>
    <div id="statsBar" class="stats-bar">
      <span class="stat-chip">已清理隐藏字符 <strong id="statInvisible">0</strong></span>
      <span class="stat-chip">已还原数学斜体 <strong id="statMathItalic">0</strong></span>
      <span class="stat-chip">已缝合碎断行 <strong id="statMergedLines">0</strong></span>
    </div>

    <div class="privacy-pill">
      <svg class="icon icon-sm" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
      </svg>
      <span>100% 浏览器本地渲染 · 零水印免费导出 PNG / SVG · 支持全局 <kbd>Ctrl</kbd> + <kbd>V</kbd></span>
    </div>
  </footer>

  <!-- 同源静态渲染与高清截图库 -->
  <script src="vendor/katex/katex.min.js"></script>
  <script src="vendor/marked.umd.js"></script>
  <script src="vendor/purify.min.js"></script>
  <script src="vendor/highlight.min.js"></script>
  <script src="vendor/modern-screenshot.js"></script>

  <!-- 内联核心纯文本清洗与逆向 LaTeX 引擎 -->
  <script>
${cleanerCode}
  </script>

  <!-- 内联多主题卡片渲染与多格式导出模块 -->
  <script>
${cardRendererCode}
  </script>

  <!-- 主工作台状态与交互控制器 -->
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
          '\u200B',
          ' −z ',
          'base',
          '\u200B',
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
          '\u200B',
          ' −μ ',
          'A',
          '\u200B',
          ' 。'
        ].join('\\n'),

        cardShowcase: [
          '## 缩放点积注意力与状态投影推导',
          '',
          '> 将高维上下文表征 $\\\\hat{z} \\\\in \\\\mathbb{R}^d$ 沿判别轴 $u \\\\propto \\\\mu_B - \\\\mu_A$ 正交投影，可实现无监督状态分离。',
          '',
          '核心注意力权重矩阵与条件高斯似然定义为：',
          '',
          '$$',
          '\\\\operatorname{Attention}(Q, K, V) = \\\\operatorname{softmax}\\\\left(\\\\frac{QK^{\\\\top}}{\\\\sqrt{d_k}}\\\\right)V, \\\\qquad p(x \\\\mid \\\\mu, \\\\sigma) = \\\\frac{1}{\\\\sqrt{2\\\\pi}\\\\sigma}\\\\exp\\\\left(-\\\\frac{(x - \\\\mu)^2}{2\\\\sigma^2}\\\\right)',
          '$$',
          '',
          '| 评估设定 | 目标表达式 | 收敛复杂度 | 验证集 R² |',
          '| :--- | :--- | :--- | :--- |',
          '| 基线空间插补 | $\\\\Delta z = z_{\\\\mathrm{ctx}} - z_{\\\\mathrm{base}}$ | $\\\\mathcal{O}(N d)$ | 0.842 |',
          '| 状态轴投影 (Ours) | $s = \\\\hat{z}^{\\\\top} u$ | $\\\\mathcal{O}(N)$ | **0.936** |',
          '',
          '\`\`\`python',
          'def project_state_score(z_hat, mu_a, mu_b, eps=1e-8):',
          '    u = (mu_b - mu_a) / (np.linalg.norm(mu_b - mu_a) + eps)',
          '    return z_hat @ u  # 标量投影得分 s',
          '\`\`\`'
        ].join('\\n'),

        multiCarousel: [
          '# 3 分钟读懂贝叶斯变分推断',
          '',
          '> 为什么我们需要 **ELBO（证据下界）**？在隐变量模型中，直接计算边缘似然往往包含高维难解积分：',
          '',
          '$$',
          'p_{\\\\theta}(x) = \\\\int p_{\\\\theta}(x, z) \\\\, \\\\mathrm{d}z',
          '$$',
          '',
          '- 隐空间维度较高时，蒙特卡洛采样方差过大',
          '- 后验分布 $p_{\\\\theta}(z \\\\mid x)$ 缺乏闭式解析解',
          '',
          '---',
          '',
          '## 核心推导：Jensen 不等式构造下界',
          '',
          '引入变分近似分布 $q_{\\\\phi}(z \\\\mid x)$，对对数似然做期望变换：',
          '',
          '$$',
          '\\\\log p_{\\\\theta}(x) \\\\geq \\\\mathbb{E}_{q_{\\\\phi}(z \\\\mid x)}\\\\left[\\\\log \\\\frac{p_{\\\\theta}(x, z)}{q_{\\\\phi}(z \\\\mid x)}\\\\right] \\\\triangleq \\\\mathcal{L}_{\\\\mathrm{ELBO}}',
          '$$',
          '',
          '进一步拆解为 **重构项** 与 **KL 正则项**：',
          '',
          '$$',
          '\\\\mathcal{L}_{\\\\mathrm{ELBO}} = \\\\mathbb{E}_{q_{\\\\phi}}\\\\big[\\\\log p_{\\\\theta}(x \\\\mid z)\\\\big] - D_{\\\\mathrm{KL}}\\\\big(q_{\\\\phi}(z \\\\mid x) \\\\,\\\\|\\\\, p(z)\\\\big)',
          '$$',
          '',
          '---',
          '',
          '## 重参数化技巧 (Reparameterization)',
          '',
          '令 $z = \\\\mu_{\\\\phi}(x) + \\\\sigma_{\\\\phi}(x) \\\\odot \\\\varepsilon$，其中 $\\\\varepsilon \\\\sim \\\\mathcal{N}(0, I)$，即可对参数 $\\\\phi$ 低方差反向传播：',
          '',
          '\`\`\`python',
          'def reparameterize(mu, logvar):',
          '    std = torch.exp(0.5 * logvar)',
          '    eps = torch.randn_like(std)',
          '    return mu + std * eps',
          '\`\`\`'
        ].join('\\n'),

        posterFormula: '\\\\mathcal{L}_{\\\\mathrm{ELBO}}(\\\\theta, \\\\phi; x) = \\\\mathbb{E}_{q_{\\\\phi}(z \\\\mid x)}\\\\big[\\\\log p_{\\\\theta}(x \\\\mid z)\\\\big] - D_{\\\\mathrm{KL}}\\\\big(q_{\\\\phi}(z \\\\mid x) \\\\,\\\\|\\\\, p(z)\\\\big)',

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
        ].join('\\n')
      };

      const inputArea = document.getElementById('inputArea');
      const outputArea = document.getElementById('outputArea');
      const cardStudioWrap = document.getElementById('cardStudioWrap');
      const tabPlainMode = document.getElementById('tabPlainMode');
      const tabCardMode = document.getElementById('tabCardMode');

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
      const optPreferHtml = document.getElementById('optPreferHtml');
      const optSubscript = document.getElementById('optSubscript');
      const optSpacing = document.getElementById('optSpacing');

      // 卡片工坊 2.0 控件
      const categoryTabsContainer = document.getElementById('categoryTabsContainer');
      const themePillsContainer = document.getElementById('themePillsContainer');
      const btnToggleDrawer = document.getElementById('btnToggleDrawer');
      const styleDrawer = document.getElementById('styleDrawer');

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
      const statInvisible = document.getElementById('statInvisible');
      const statMathItalic = document.getElementById('statMathItalic');
      const statMergedLines = document.getElementById('statMergedLines');
      const toast = document.getElementById('toast');
      const toastText = document.getElementById('toastText');

      let activeMode = 'plain';
      let activeCategory = 'all';
      let activeCardTheme = 'claude-editorial';
      let lastHtmlClipboard = '';
      let lastPlainForHtml = '';
      let toastTimer = null;
      let copyBtnTimer = null;

      // 渲染主题分类标签与主题胶囊
      function renderCategoryTabs() {
        categoryTabsContainer.innerHTML = '';
        MathCardRenderer.THEME_CATEGORIES.forEach(cat => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cat-tab' + (cat.id === activeCategory ? ' active' : '');
          btn.textContent = cat.name;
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
          btn.innerHTML = \`<span class="theme-dot" style="background:\${t.swatch}"></span><span>\${t.name}</span>\`;
          btn.addEventListener('click', () => {
            activeCardTheme = t.id;
            optShowChrome.checked = !!t.defaultChromeOn;
            renderThemePills();
            renderCardPreview();
            savePrefs();
          });
          themePillsContainer.appendChild(btn);
        });
      }

      // 读取持久化偏好
      try {
        const saved = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
        if (typeof saved.autoCopy === 'boolean') optAutoCopy.checked = saved.autoCopy;
        if (typeof saved.removeEmptyLines === 'boolean') optRemoveEmptyLines.checked = saved.removeEmptyLines;
        if (typeof saved.preferHtml === 'boolean') optPreferHtml.checked = saved.preferHtml;
        if (saved.subscript) optSubscript.value = saved.subscript;
        if (saved.spacing) optSpacing.value = saved.spacing;
        if (saved.activeMode === 'card' || saved.activeMode === 'plain') activeMode = saved.activeMode;
        if (saved.cardTheme && MathCardRenderer.CARD_THEMES.some(t => t.id === saved.cardTheme)) {
          activeCardTheme = saved.cardTheme;
        }
        if (saved.cardBackdrop) optCardBackdrop.value = saved.cardBackdrop;
        if (saved.aspectRatio) optAspectRatio.value = saved.aspectRatio;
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
      } catch (_) {}

      renderCategoryTabs();
      renderThemePills();
      switchOutputMode(activeMode, false);

      btnToggleDrawer.addEventListener('click', () => {
        const open = styleDrawer.classList.toggle('open');
        btnToggleDrawer.classList.toggle('active-drawer', open);
      });

      function savePrefs(extra) {
        try {
          const prev = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
          localStorage.setItem('ai_math_cleaner_prefs', JSON.stringify(Object.assign({}, prev, {
            autoCopy: optAutoCopy.checked,
            removeEmptyLines: optRemoveEmptyLines.checked,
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
            exportFormat: optExportFormat.value
          }, extra || {})));
        } catch (_) {}
      }

      function switchOutputMode(mode, shouldSave = true) {
        activeMode = mode === 'card' ? 'card' : 'plain';
        const isCard = activeMode === 'card';
        tabPlainMode.classList.toggle('active', !isCard);
        tabPlainMode.setAttribute('aria-selected', String(!isCard));
        tabCardMode.classList.toggle('active', isCard);
        tabCardMode.setAttribute('aria-selected', String(isCard));

        outputArea.style.display = isCard ? 'none' : 'block';
        cardStudioWrap.classList.toggle('active', isCard);
        outputMeta.style.display = isCard ? 'none' : 'inline';

        if (isCard) renderCardPreview();
        if (shouldSave) savePrefs();
      }

      tabPlainMode.addEventListener('click', () => switchOutputMode('plain'));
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
          btnCopyLabel.textContent = '复制纯文本';
        }, 1600);
      }

      async function copyTextToClipboard(text, customMsg) {
        if (!text) return false;
        try {
          await navigator.clipboard.writeText(text);
          triggerCopyButtonFeedback();
          showToast(customMsg || '已复制干净纯文本到剪贴板');
          return true;
        } catch (_) {
          const prevDisplay = outputArea.style.display;
          outputArea.style.display = 'block';
          outputArea.select();
          const ok = document.execCommand('copy');
          outputArea.style.display = prevDisplay;
          if (ok) {
            triggerCopyButtonFeedback();
            showToast(customMsg || '已复制干净纯文本到剪贴板');
          }
          return ok;
        }
      }

      function countDiagnostics(raw, cleaned) {
        const invMatches = raw.match(/[\\u00A0\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2069\\uFEFF]/g);
        let mathItalics = 0;
        for (const ch of raw) {
          const cp = ch.codePointAt(0);
          if ((cp >= 0x1D400 && cp <= 0x1D7FF) || cp === 0x210E) mathItalics++;
        }
        const inLines = raw ? raw.replace(/\\r\\n?/g, '\\n').split('\\n').length : 0;
        const outLines = cleaned ? cleaned.split('\\n').length : 0;
        return {
          inLines,
          outLines,
          invisible: invMatches ? invMatches.length : 0,
          mathItalics,
          mergedLines: Math.max(0, inLines - outLines)
        };
      }

      /**
       * 构建并渲染单卡或多卡序列
       */
      function renderCardPreview() {
        const raw = inputArea.value;
        if (!raw || !raw.trim()) {
          cardEmptyHint.style.display = 'block';
          slidesContainer.style.display = 'none';
          slidesContainer.innerHTML = '';
          downloadCardLabel.textContent = '下载图片';
          return;
        }

        const htmlClip = (optPreferHtml.checked && lastHtmlClipboard && raw === lastPlainForHtml) ? lastHtmlClipboard : '';
        const mdInfo = AIMathCleaner.cleanToMarkdownWithLatex(raw, htmlClip);
        const slides = optSplitSlides.checked
          ? MathCardRenderer.splitMarkdownIntoSlides(mdInfo.markdown)
          : [mdInfo.markdown];

        const validSlides = slides.length > 0 ? slides : [mdInfo.markdown];
        const total = validSlides.length;

        const widthPx = Number(optWidthRange.value) || 660;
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

          // 多卡时每张卡片右上角提供独立快捷复制/下载悬浮条
          if (total > 1) {
            const hoverBar = document.createElement('div');
            hoverBar.className = 'slide-hover-bar';
            const bCopy = document.createElement('button');
            bCopy.type = 'button';
            bCopy.className = 'slide-mini-btn';
            bCopy.textContent = \`复制第 \${idx + 1} 张\`;
            bCopy.addEventListener('click', () => copySingleStageToClipboard(stageEl, idx + 1));

            const bDown = document.createElement('button');
            bDown.type = 'button';
            bDown.className = 'slide-mini-btn';
            bDown.textContent = \`下载第 \${idx + 1} 张\`;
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

          cardEl.innerHTML = \`\${chromeHtml}<div class="mc-body" style="font-size:\${fontPx}px;">\${bodyHtml}</div>\${footerHtml}\`;
          stageEl.appendChild(cardEl);
          wrap.appendChild(stageEl);
          slidesContainer.appendChild(wrap);
        });

        downloadCardLabel.textContent = total > 1 ? \`下载全部 (\${total} 张)\` : '下载图片';

        if (activeMode === 'card') {
          const labelMap = {
            'html-dom': '网页 DOM 还原排版',
            'bare-latex': '裸公式智能排版',
            'ghost-reconstructed': '乱码逆向还原公式',
            'markdown-latex': total > 1 ? \`多卡连载 (\${total} 页)\` : 'Markdown + KaTeX'
          };
          channelBadge.textContent = total > 1 ? \`多卡连载 (\${total} 页)\` : (labelMap[mdInfo.sourceType] || 'KaTeX 卡片渲染');
        }

        requestAnimationFrame(() => {
          slidesContainer.querySelectorAll('.mc-body').forEach(bodyEl => {
            MathCardRenderer.enhanceRenderedCardDom(bodyEl, window.hljs);
          });
        });
      }

      function runTransform(triggerAutoCopy = false) {
        const raw = inputArea.value;
        if (!raw) {
          outputArea.value = '';
          inputMeta.textContent = '0 行 · 0 字符';
          outputMeta.textContent = '0 行 · 0 字符';
          channelBadge.textContent = '等待输入';
          statInvisible.textContent = '0';
          statMathItalic.textContent = '0';
          statMergedLines.textContent = '0';
          renderCardPreview();
          return;
        }

        const opts = {
          subscriptMode: optSubscript.value,
          compactOperators: optSpacing.value === 'compact',
          removeEmptyLines: optRemoveEmptyLines.checked
        };
        let cleaned = '';
        let usedChannel = 'plain';

        if (optPreferHtml.checked && lastHtmlClipboard && raw === lastPlainForHtml) {
          const res = AIMathCleaner.cleanMathHtml(lastHtmlClipboard, raw, opts);
          cleaned = res.text;
          usedChannel = res.channel;
        } else {
          cleaned = AIMathCleaner.cleanMathText(raw, opts);
        }

        outputArea.value = cleaned;

        const diag = countDiagnostics(raw, cleaned);
        inputMeta.textContent = \`\${diag.inLines} 行 · \${[...raw].length} 字符\`;
        outputMeta.textContent = \`\${diag.outLines} 行 · \${[...cleaned].length} 字符\`;

        if (activeMode === 'plain') {
          channelBadge.textContent = usedChannel === 'html-dom'
            ? '网页 DOM 无损通道'
            : (/(^|[^\\\\])(\\\$|\\\\\\(|\\\\\\[)/.test(raw) ? 'LaTeX + 纯文本引擎' : '双层重影清洗引擎');
        }

        statInvisible.textContent = String(diag.invisible);
        statMathItalic.textContent = String(diag.mathItalics);
        statMergedLines.textContent = String(diag.mergedLines);

        if (activeMode === 'card') {
          renderCardPreview();
        }

        if (triggerAutoCopy && activeMode === 'plain' && optAutoCopy.checked && cleaned) {
          copyTextToClipboard(cleaned, \`已清洗并自动复制纯文本（缝合 \${diag.mergedLines} 行断行）\`);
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
          showToast(slideNo ? \`已复制第 \${slideNo} 张高清卡片到剪贴板！\` : \`已将高清卡片图复制到剪贴板，可直接粘贴至微信 / PPT！\`);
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

        const suffix = totalSlides > 1 ? \`-slide-\${String(slideNo).padStart(2, '0')}\` : '';
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = \`mathclean-\${activeCardTheme}\${suffix}-\${Date.now().toString().slice(-5)}.\${ext}\`;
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
        copyCardImgLabel.textContent = '渲染中...';
        try {
          await copySingleStageToClipboard(firstStage, 0);
          btnCopyCardImg.classList.add('copied');
          copyCardImgLabel.textContent = '已复制图片';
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
          const fmtDesc = ext === 'svg' ? '无损 SVG 矢量图' : \`\${scale}x 超清 PNG\`;
          showToast(stages.length > 1 ? \`已批量导出全部 \${stages.length} 张 \${fmtDesc}！\` : \`已导出无水印 \${fmtDesc}\`);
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
                await copyTextToClipboard(outputArea.value, '已读取剪贴板、完成清洗并写回剪贴板！');
              } else if (activeMode === 'card') {
                showToast('已读取剪贴板并生成高清公式卡片预览！');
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
            await copyTextToClipboard(outputArea.value, '已读取剪贴板、完成清洗并写回剪贴板！');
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

      sampleSelector.addEventListener('change', () => {
        const key = sampleSelector.value;
        if (!key || !SAMPLES[key]) return;
        lastHtmlClipboard = '';
        lastPlainForHtml = '';
        inputArea.value = SAMPLES[key];

        if (key === 'cardShowcase') {
          optPosterMath.checked = false;
          optSplitSlides.checked = false;
          optAspectRatio.value = 'auto';
          optWidthRange.value = '660';
          widthRangeVal.textContent = '660px';
          switchOutputMode('card', false);
        } else if (key === 'multiCarousel') {
          optPosterMath.checked = false;
          optSplitSlides.checked = true;
          optAspectRatio.value = '3:4';
          optWidthRange.value = '480';
          widthRangeVal.textContent = '480px';
          activeCardTheme = 'grid-notebook';
          optShowChrome.checked = true;
          renderThemePills();
          switchOutputMode('card', false);
        } else if (key === 'posterFormula') {
          optPosterMath.checked = true;
          optSplitSlides.checked = false;
          optAspectRatio.value = 'auto';
          optWidthRange.value = '680';
          widthRangeVal.textContent = '680px';
          switchOutputMode('card', false);
        } else {
          optPosterMath.checked = false;
          optSplitSlides.checked = false;
        }
        runTransform(false);
        showToast('已载入演示样例，可自由切换 14 套主题或调整版式');
      });

      [optAutoCopy, optRemoveEmptyLines, optPreferHtml, optSubscript, optSpacing].forEach(el => {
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
fs.writeFileSync(outPath, htmlTemplate, 'utf8');
console.log('Successfully built Studio 2.0 index.html:', outPath);
