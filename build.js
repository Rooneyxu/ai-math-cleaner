/**
 * 构建 MathClean 公网双视图完整版 index.html
 * 内联核心纯文本清洗引擎 cleaner.js 与多主题卡片渲染器 card-renderer.js，同源引用 vendor/ 高清排版与截图库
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
  <title>MathClean · AI 公式乱码清洗 & Markdown 公式转精美图片工具</title>
  <meta name="description" content="一键消除从 ChatGPT、Claude、Gemini、DeepSeek 网页框选复制数学公式产生的双倍重影与断行乱码，支持转为干净纯文本 Unicode 或导出多种主题的高清 Markdown 数学公式分享卡片图片。" />
  <meta property="og:title" content="MathClean · AI 公式乱码清洗 & Markdown 公式转高清卡片" />
  <meta property="og:description" content="粘贴一次，既可复制干净纯文本 Unicode，也可一键生成极简、极客暗色、学术论文、弥散极光等多主题高清公式图片，免费无水印。" />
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
      --checker-b: #e2e8f0;
      --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.02);
      --shadow-md: 0 10px 30px -10px rgba(15, 23, 42, 0.07), 0 4px 12px -4px rgba(15, 23, 42, 0.03);
      --shadow-btn: 0 4px 12px rgba(37, 99, 235, 0.22);
      --radius-lg: 16px;
      --radius-md: 12px;
      --radius-sm: 9px;
      --font-sans: "Inter", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, -apple-system, sans-serif;
      --font-math-text: "Segoe UI", "Cambria Math", "STIX Two Math", "PingFang SC", "Microsoft YaHei", sans-serif;
      --font-mono: "JetBrains Mono", "Cascadia Code", "Consolas", monospace;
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
      --checker-a: #0f172a;
      --checker-b: #1e293b;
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
      padding: 18px 24px;
      gap: 14px;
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
      max-width: 1480px;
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
      gap: 14px;
    }

    .brand-logo {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);
      flex-shrink: 0;
      display: block;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .brand-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .brand-text h1 {
      font-size: 1.2rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.73rem;
      font-weight: 600;
      padding: 2px 9px;
      border-radius: 999px;
      background: var(--badge-bg);
      color: var(--badge-text);
    }

    .brand-sub {
      font-size: 0.83rem;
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
      gap: 8px;
      padding: 5px 12px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      font-size: 0.77rem;
      color: var(--text-muted);
    }

    .demo-Showcase code {
      font-family: var(--font-math-text);
      padding: 1px 6px;
      border-radius: 5px;
      background: var(--demo-bg);
      color: var(--demo-code);
      font-size: 0.79rem;
    }

    .demo-Showcase .demo-clean {
      background: var(--primary-soft);
      color: var(--primary);
      font-weight: 600;
    }

    @media (max-width: 1080px) {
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
      transform: translateY(-1px);
    }

    html[data-theme="dark"] .icon-sun { display: block; }
    html[data-theme="dark"] .icon-moon { display: none; }
    html:not([data-theme="dark"]) .icon-sun { display: none; }
    html:not([data-theme="dark"]) .icon-moon { display: block; }

    /* 主操作栏 */
    .toolbar {
      max-width: 1480px;
      width: 100%;
      margin: 0 auto;
      background: var(--surface-glass);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 10px 15px;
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

    button, select {
      font-family: inherit;
      font-size: 0.84rem;
      border-radius: var(--radius-sm);
      transition: all 0.16s ease;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 13px;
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
      transform: translateY(-1px);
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
      padding: 7px 11px 7px 31px;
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
      gap: 12px;
      font-size: 0.81rem;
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

    .opt-select {
      padding: 4px 8px;
      border: 1px solid var(--border);
      background: var(--surface-subtle);
      color: var(--text);
      font-size: 0.8rem;
      outline: none;
      cursor: pointer;
    }

    /* 双栏主编辑工作台 */
    main {
      max-width: 1480px;
      width: 100%;
      margin: 0 auto;
      flex: 1;
      display: grid;
      grid-template-columns: minmax(360px, 44%) minmax(420px, 56%);
      gap: 16px;
      min-height: 540px;
    }

    @media (max-width: 980px) {
      body { padding: 12px; }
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
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }

    .pane-left:focus-within {
      border-color: var(--border-focus);
      box-shadow: var(--shadow-md), 0 0 0 3px var(--focus-ring);
    }

    .pane-header {
      padding: 9px 15px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 48px;
      font-size: 0.83rem;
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
      font-size: 0.76rem;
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

    /* 分段切换胶囊（纯文本 vs 精美图片卡片） */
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
      font-size: 0.81rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .mode-tab:hover {
      color: var(--text);
    }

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
      padding: 18px;
      background: transparent;
      color: var(--text);
      font-family: var(--font-math-text);
      font-size: 0.96rem;
      line-height: 1.74;
      letter-spacing: 0.01em;
    }

    textarea::placeholder {
      color: var(--text-muted);
      opacity: 0.72;
    }

    /* =========================================================================
       图片卡片工作坊专属控制栏与画布预览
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
      padding: 10px 14px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .theme-strip-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .theme-pills {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .theme-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface-subtle);
      color: var(--text-secondary);
      font-size: 0.77rem;
      font-weight: 600;
      cursor: pointer;
    }

    .theme-pill:hover {
      border-color: var(--border-strong);
      color: var(--text);
    }

    .theme-pill.active {
      background: var(--primary-soft);
      border-color: var(--primary);
      color: var(--primary);
    }

    .theme-dot {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      border: 1px solid rgba(128, 128, 128, 0.32);
      flex-shrink: 0;
    }

    .card-sub-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.79rem;
      color: var(--text-secondary);
    }

    .card-toggles {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 11px;
    }

    .card-export-btns {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .btn-sm {
      padding: 5px 11px;
      font-size: 0.79rem;
      border-radius: 8px;
    }

    /* 预览滚动视口（含透明棋盘格底） */
    .card-viewport {
      flex: 1;
      overflow: auto;
      padding: 24px 18px;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background-color: var(--checker-a);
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
      font-size: 0.9rem;
      padding: 40px 20px;
      line-height: 1.7;
    }

    /* 真正被截图导出的舞台节点 #captureStage */
    .capture-stage {
      padding: 38px 42px;
      border-radius: 18px;
      display: inline-flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: center;
      transition: background 0.22s ease, padding 0.2s ease;
      max-width: 100%;
    }

    .capture-stage.no-backdrop {
      padding: 0;
      border-radius: 0;
      background: transparent !important;
    }

    /* 宽度预设 */
    .mc-card {
      width: 660px;
      max-width: 100%;
      border-radius: 16px;
      padding: 32px 36px;
      position: relative;
      overflow: hidden;
    }

    .mc-card[data-width="compact"] { width: 460px; padding: 26px 28px; }
    .mc-card[data-width="standard"] { width: 660px; padding: 32px 36px; }
    .mc-card[data-width="wide"] { width: 860px; padding: 36px 42px; }
    .mc-card[data-width="auto"] { width: auto; min-width: 320px; max-width: 880px; }

    /* macOS 窗口圆点装饰栏 */
    .mc-window-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }

    .mc-dots {
      display: inline-flex;
      gap: 7px;
    }

    .mc-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
    }
    .mc-dot-r { background: #ff5f56; }
    .mc-dot-y { background: #ffbd2e; }
    .mc-dot-g { background: #27c93f; }

    /* 卡片排版公共基础规范 */
    .mc-body {
      font-size: 16px;
      line-height: 1.78;
      word-wrap: break-word;
      overflow-wrap: break-word;
    }

    /* 公式放大特写海报模式 */
    .mc-card.poster-math .mc-body {
      font-size: 19px;
      text-align: center;
      padding: 10px 6px;
    }

    .mc-card.poster-math .mc-math-block {
      font-size: 1.24em;
      margin: 12px 0;
    }

    .mc-body > *:first-child { margin-top: 0 !important; }
    .mc-body > *:last-child { margin-bottom: 0 !important; }

    .mc-body h1, .mc-body h2, .mc-body h3, .mc-body h4 {
      font-weight: 700;
      line-height: 1.35;
      margin: 1.25em 0 0.55em;
      letter-spacing: -0.015em;
    }
    .mc-body h1 { font-size: 1.55em; padding-bottom: 0.3em; border-bottom: 1px solid var(--mc-rule); }
    .mc-body h2 { font-size: 1.3em; padding-bottom: 0.22em; border-bottom: 1px solid var(--mc-rule); }
    .mc-body h3 { font-size: 1.12em; }

    .mc-body p { margin: 0.72em 0; }
    .mc-body ul, .mc-body ol { margin: 0.7em 0; padding-left: 1.55em; }
    .mc-body li { margin: 0.32em 0; }
    .mc-body strong { font-weight: 700; color: var(--mc-strong); }

    .mc-body blockquote {
      margin: 0.95em 0;
      padding: 0.6em 1em;
      border-left: 3.5px solid var(--mc-accent);
      background: var(--mc-quote-bg);
      color: var(--mc-quote-text);
      border-radius: 0 8px 8px 0;
    }

    .mc-body code {
      font-family: var(--font-mono);
      font-size: 0.87em;
      padding: 0.16em 0.42em;
      border-radius: 5px;
      background: var(--mc-code-inline-bg);
      color: var(--mc-code-inline-fg);
    }

    .mc-body pre {
      margin: 1em 0;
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
      margin: 1.3em 0;
    }

    /* GFM 表格基础样式 */
    .mc-body table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.05em 0;
      font-size: 0.92em;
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

    /* KaTeX 公式容器精修 */
    .mc-math-block {
      margin: 1.05em 0;
      text-align: center;
      overflow: visible;
    }

    .mc-math-block .katex-display {
      margin: 0;
    }

    .mc-math-inline .katex {
      font-size: 1.05em;
    }

    /* =========================================================================
       6 套精选主题配色方案
       ========================================================================= */

    /* 1. 极简纯白 Minimal Light */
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

    /* 2. 深邃极客 Geek Dark */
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

    /* 3. 学术论文 Academic Paper（衬线体 + 经典 LaTeX 三线表） */
    .mc-card[data-card-theme="academic-paper"] {
      background: #fcfbf7;
      color: #1c1917;
      font-family: "Cambria", "Georgia", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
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

    /* 4. 弥散极光 Aurora Glass */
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

    /* 5. 温润笔记 Warm Notion */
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

    /* 6. 复古羊皮纸 Vintage Parchment */
    .mc-card[data-card-theme="vintage-parchment"] {
      background: linear-gradient(165deg, #f8f0dc 0%, #f1e4c6 100%);
      color: #3b2a1a;
      font-family: "Georgia", "Cambria", "Noto Serif SC", "Songti SC", serif;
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

    /* highlight.js 语法高亮配色（自动适配亮色与暗色卡片） */
    .mc-card .hljs-comment, .mc-card .hljs-quote { color: #6a737d; font-style: italic; }
    .mc-card .hljs-keyword, .mc-card .hljs-selector-tag { color: #d73a49; font-weight: 600; }
    .mc-card .hljs-string, .mc-card .hljs-attr { color: #032f62; }
    .mc-card .hljs-number, .mc-card .hljs-literal, .mc-card .hljs-variable { color: #005cc5; }
    .mc-card .hljs-title, .mc-card .hljs-section, .mc-card .hljs-built_in { color: #6f42c1; }

    .mc-card[data-card-theme="geek-dark"] .hljs-comment,
    .mc-card[data-card-theme="geek-dark"] .hljs-quote { color: #8b949e; }
    .mc-card[data-card-theme="geek-dark"] .hljs-keyword,
    .mc-card[data-card-theme="geek-dark"] .hljs-selector-tag { color: #ff7b72; }
    .mc-card[data-card-theme="geek-dark"] .hljs-string,
    .mc-card[data-card-theme="geek-dark"] .hljs-attr { color: #a5d6ff; }
    .mc-card[data-card-theme="geek-dark"] .hljs-number,
    .mc-card[data-card-theme="geek-dark"] .hljs-literal,
    .mc-card[data-card-theme="geek-dark"] .hljs-variable { color: #79c0ff; }
    .mc-card[data-card-theme="geek-dark"] .hljs-title,
    .mc-card[data-card-theme="geek-dark"] .hljs-section,
    .mc-card[data-card-theme="geek-dark"] .hljs-built_in { color: #d2a8ff; }

    /* 页脚统计与隐私标识 */
    footer {
      max-width: 1480px;
      width: 100%;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-size: 0.79rem;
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
      font-size: 0.76rem;
    }

    .stat-chip strong {
      color: var(--text);
      font-family: var(--font-mono);
      font-size: 0.77rem;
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
      font-size: 0.72rem;
      padding: 1px 6px;
      border-radius: 5px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-secondary);
      box-shadow: 0 1px 0 var(--border-strong);
    }

    /* 悬浮通知 Toast */
    .toast {
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(-24px);
      background: var(--surface);
      color: var(--success);
      border: 1px solid var(--success-border);
      padding: 8px 18px;
      border-radius: 999px;
      font-size: 0.85rem;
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

  <!-- 顶部提示气泡 -->
  <div id="toast" class="toast" role="status" aria-live="polite">
    <svg class="icon" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
    <span id="toastText">已转换为干净 Unicode 并复制到剪贴板</span>
  </div>

  <!-- 网站头部 -->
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
          <h1>MathClean · AI 公式乱码清洗 &amp; 精美卡片工坊</h1>
          <span class="badge">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
            纯文本清洗 + 多主题公式图片
          </span>
        </div>
        <p class="brand-sub">粘贴一次网页框选乱码、Markdown 或 LaTeX 公式：既可复制干净纯文本，也可一键导出教科书级高清卡片图</p>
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

  <!-- 快捷操作与纯文本偏好栏 -->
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
          <option value="cardShowcase">样例 2：Markdown + 公式 + 代码 + 三线表卡片</option>
          <option value="posterFormula">样例 3：单条核心公式海报特写 (适合贴 PPT)</option>
          <option value="advanced">样例 4：分式、上下标、求和与根式乱码</option>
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
      <label class="opt-item" title="直接从浏览器网页复制粘贴时，优先提取原始 KaTeX/MathJax 结构">
        <input type="checkbox" id="optPreferHtml" checked />
        网页富文本无损优先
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

  <!-- 双栏主编辑与预览工作台 -->
  <main>
    <!-- 左侧统一输入区 -->
    <div class="pane pane-left">
      <div class="pane-header">
        <span class="pane-title">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          输入内容（网页复制乱码 / Markdown / 数学公式）
        </span>
        <span id="inputMeta" class="pane-meta">0 行 · 0 字符</span>
      </div>
      <textarea
        id="inputArea"
        spellcheck="false"
        placeholder="在此输入或按 Ctrl+V 粘贴：&#10;1. 从 ChatGPT / Claude / Gemini / DeepSeek 网页框选复制的公式乱码文本&#10;2. 含 $...$ / $$...$$ 公式、表格、代码块的 Markdown 笔记&#10;3. 单条裸 LaTeX 公式（如 \\frac{1}{\\sqrt{2\\pi}\\sigma} e^{-x^2/2}，右侧切到图片卡片即刻生成高清配图！）"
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
            精美图片卡片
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

      <!-- 视图 B：多主题 Markdown & 公式图片工坊 -->
      <div id="cardStudioWrap" class="card-studio-wrap">
        <div class="card-controls-bar">
          <div class="theme-strip-row">
            <div id="themePillsContainer" class="theme-pills" aria-label="选择卡片主题"></div>
          </div>

          <div class="card-sub-controls">
            <div class="card-toggles">
              <label class="opt-item">
                衬底：
                <select id="optCardBackdrop" class="opt-select">
                  <option value="auto">主题默认衬底</option>
                  <option value="none">透明无外框 (适合贴 PPT)</option>
                  <option value="aurora">极光蓝紫渐变</option>
                  <option value="ocean">深海青蓝渐变</option>
                  <option value="mint">清晨薄荷渐变</option>
                  <option value="sunset">落日暖霞渐变</option>
                  <option value="midnight">深空暗夜衬底</option>
                </select>
              </label>

              <label class="opt-item">
                宽度：
                <select id="optCardWidth" class="opt-select">
                  <option value="standard">标准卡片 (660px)</option>
                  <option value="compact">手机竖屏 (460px)</option>
                  <option value="wide">宽屏汇报 (860px)</option>
                  <option value="auto">内容自适应</option>
                </select>
              </label>

              <label class="opt-item" title="在卡片左上角展示精致的 macOS 风格红黄绿圆点">
                <input type="checkbox" id="optWindowDots" />
                窗口圆点
              </label>

              <label class="opt-item" title="放大字号并居中数学公式，非常适合制作独立公式高清插图贴入 PPT">
                <input type="checkbox" id="optPosterMath" />
                公式居中特写
              </label>
            </div>

            <div class="card-export-btns">
              <select id="optExportScale" class="opt-select" title="导出图片分辨率倍率">
                <option value="2">2x 高清</option>
                <option value="3">3x 印刷超清</option>
              </select>

              <button id="btnCopyCardImg" class="btn btn-accent btn-sm" title="复制高清图片到系统剪贴板，可直接 Ctrl+V 粘贴到微信/飞书/PPT">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span id="copyCardImgLabel">复制图片</span>
              </button>

              <button id="btnDownloadCardPng" class="btn btn-primary btn-sm" title="下载无水印高清 PNG 图片">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                下载 PNG
              </button>
            </div>
          </div>
        </div>

        <!-- 可滚动卡片画布预览区 -->
        <div class="card-viewport">
          <div id="cardEmptyHint" class="card-empty-hint">
            在左侧粘贴 Markdown、LaTeX 公式或 AI 网页复制的文字，<br/>或点击顶部「载入演示样例」实时生成多主题精美卡片图片
          </div>

          <div id="captureStage" class="capture-stage" style="display:none;">
            <article id="renderedCard" class="mc-card" data-card-theme="minimal-light" data-width="standard">
              <div id="cardWindowBar" class="mc-window-bar" style="display:none;">
                <span class="mc-dots">
                  <span class="mc-dot mc-dot-r"></span>
                  <span class="mc-dot mc-dot-y"></span>
                  <span class="mc-dot mc-dot-g"></span>
                </span>
              </div>
              <div id="cardBodyContent" class="mc-body"></div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- 页脚统计与隐私说明 -->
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
      <span>100% 浏览器本地实时渲染 · 零水印免费导出 · 支持全局 <kbd>Ctrl</kbd> + <kbd>V</kbd></span>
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

  <!-- 内联多主题卡片渲染与导出模块 -->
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
      const plainPrefsGroup = document.getElementById('plainPrefsGroup');

      const btnPasteClean = document.getElementById('btnPasteClean');
      const btnCopyText = document.getElementById('btnCopyText');
      const btnCopyLabel = document.getElementById('btnCopyLabel');
      const iconCopyDefault = document.getElementById('iconCopyDefault');
      const iconCopyDone = document.getElementById('iconCopyDone');
      const btnClear = document.getElementById('btnClear');
      const btnTheme = document.getElementById('btnTheme');
      const sampleSelector = document.getElementById('sampleSelector');

      const optAutoCopy = document.getElementById('optAutoCopy');
      const optPreferHtml = document.getElementById('optPreferHtml');
      const optSubscript = document.getElementById('optSubscript');
      const optSpacing = document.getElementById('optSpacing');

      // 卡片工坊控件
      const themePillsContainer = document.getElementById('themePillsContainer');
      const optCardBackdrop = document.getElementById('optCardBackdrop');
      const optCardWidth = document.getElementById('optCardWidth');
      const optWindowDots = document.getElementById('optWindowDots');
      const optPosterMath = document.getElementById('optPosterMath');
      const optExportScale = document.getElementById('optExportScale');
      const btnCopyCardImg = document.getElementById('btnCopyCardImg');
      const copyCardImgLabel = document.getElementById('copyCardImgLabel');
      const btnDownloadCardPng = document.getElementById('btnDownloadCardPng');

      const cardEmptyHint = document.getElementById('cardEmptyHint');
      const captureStage = document.getElementById('captureStage');
      const renderedCard = document.getElementById('renderedCard');
      const cardWindowBar = document.getElementById('cardWindowBar');
      const cardBodyContent = document.getElementById('cardBodyContent');

      const inputMeta = document.getElementById('inputMeta');
      const outputMeta = document.getElementById('outputMeta');
      const channelBadge = document.getElementById('channelBadge');
      const statInvisible = document.getElementById('statInvisible');
      const statMathItalic = document.getElementById('statMathItalic');
      const statMergedLines = document.getElementById('statMergedLines');
      const toast = document.getElementById('toast');
      const toastText = document.getElementById('toastText');

      let activeMode = 'plain'; // 'plain' | 'card'
      let activeCardTheme = 'minimal-light';
      let lastHtmlClipboard = '';
      let lastPlainForHtml = '';
      let toastTimer = null;
      let copyBtnTimer = null;

      // 初始化 6 枚主题色卡按钮
      MathCardRenderer.CARD_THEMES.forEach(t => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-pill' + (t.id === activeCardTheme ? ' active' : '');
        btn.dataset.themeId = t.id;
        btn.innerHTML = \`<span class="theme-dot" style="background:\${t.swatch}"></span><span>\${t.name}</span>\`;
        btn.addEventListener('click', () => {
          activeCardTheme = t.id;
          // 弥散极光默认带窗口圆点更具美感，用户亦可随时开关
          if (t.id === 'aurora-glass' && !localStorage.getItem('mc_dots_touched')) {
            optWindowDots.checked = true;
          }
          syncThemePillsUi();
          applyCardThemeAndFrame();
          savePrefs();
        });
        themePillsContainer.appendChild(btn);
      });

      function syncThemePillsUi() {
        themePillsContainer.querySelectorAll('.theme-pill').forEach(el => {
          el.classList.toggle('active', el.dataset.themeId === activeCardTheme);
        });
      }

      // 读取持久化偏好
      try {
        const saved = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
        if (typeof saved.autoCopy === 'boolean') optAutoCopy.checked = saved.autoCopy;
        if (typeof saved.preferHtml === 'boolean') optPreferHtml.checked = saved.preferHtml;
        if (saved.subscript) optSubscript.value = saved.subscript;
        if (saved.spacing) optSpacing.value = saved.spacing;
        if (saved.activeMode === 'card' || saved.activeMode === 'plain') activeMode = saved.activeMode;
        if (saved.cardTheme) activeCardTheme = saved.cardTheme;
        if (saved.cardBackdrop) optCardBackdrop.value = saved.cardBackdrop;
        if (saved.cardWidth) optCardWidth.value = saved.cardWidth;
        if (typeof saved.windowDots === 'boolean') optWindowDots.checked = saved.windowDots;
        if (typeof saved.posterMath === 'boolean') optPosterMath.checked = saved.posterMath;
        if (saved.exportScale) optExportScale.value = String(saved.exportScale);
      } catch (_) {}

      syncThemePillsUi();
      switchOutputMode(activeMode, false);

      function savePrefs(extra) {
        try {
          const prev = JSON.parse(localStorage.getItem('ai_math_cleaner_prefs') || '{}');
          localStorage.setItem('ai_math_cleaner_prefs', JSON.stringify(Object.assign({}, prev, {
            autoCopy: optAutoCopy.checked,
            preferHtml: optPreferHtml.checked,
            subscript: optSubscript.value,
            spacing: optSpacing.value,
            activeMode,
            cardTheme: activeCardTheme,
            cardBackdrop: optCardBackdrop.value,
            cardWidth: optCardWidth.value,
            windowDots: optWindowDots.checked,
            posterMath: optPosterMath.checked,
            exportScale: optExportScale.value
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

        if (isCard) {
          renderCardPreview();
        }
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

      function getPlainOptions() {
        return {
          subscriptMode: optSubscript.value,
          compactOperators: optSpacing.value === 'compact'
        };
      }

      function showToast(msg) {
        toastText.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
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

      function applyCardThemeAndFrame() {
        renderedCard.setAttribute('data-card-theme', activeCardTheme);
        renderedCard.setAttribute('data-width', optCardWidth.value);
        renderedCard.classList.toggle('poster-math', optPosterMath.checked);
        cardWindowBar.style.display = optWindowDots.checked ? 'flex' : 'none';

        const backdropVal = optCardBackdrop.value;
        if (backdropVal === 'none') {
          captureStage.classList.add('no-backdrop');
          captureStage.style.background = 'transparent';
        } else {
          captureStage.classList.remove('no-backdrop');
          captureStage.style.background = MathCardRenderer.resolveBackdropCss(activeCardTheme, backdropVal);
        }

        requestAnimationFrame(() => {
          MathCardRenderer.enhanceRenderedCardDom(cardBodyContent, window.hljs);
        });
      }

      function renderCardPreview() {
        const raw = inputArea.value;
        if (!raw || !raw.trim()) {
          cardEmptyHint.style.display = 'block';
          captureStage.style.display = 'none';
          cardBodyContent.innerHTML = '';
          return;
        }

        const htmlClip = (optPreferHtml.checked && lastHtmlClipboard && raw === lastPlainForHtml) ? lastHtmlClipboard : '';
        const mdInfo = AIMathCleaner.cleanToMarkdownWithLatex(raw, htmlClip);

        const cardHtml = MathCardRenderer.renderMarkdownWithMathToHtml(
          mdInfo.markdown,
          window.katex,
          window.marked,
          window.DOMPurify
        );

        cardEmptyHint.style.display = 'none';
        captureStage.style.display = 'inline-flex';
        cardBodyContent.innerHTML = cardHtml;

        if (activeMode === 'card') {
          const labelMap = {
            'html-dom': '网页 DOM 还原排版',
            'bare-latex': '裸公式智能排版',
            'ghost-reconstructed': '乱码逆向还原公式',
            'markdown-latex': 'Markdown + KaTeX 渲染'
          };
          channelBadge.textContent = labelMap[mdInfo.sourceType] || 'KaTeX 卡片渲染';
        }

        applyCardThemeAndFrame();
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

        const opts = getPlainOptions();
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

      // 高清图片复制与 PNG 下载
      btnCopyCardImg.addEventListener('click', async () => {
        if (!inputArea.value.trim()) {
          showToast('请先输入或载入需要生成图片的内容');
          return;
        }
        const origLabel = copyCardImgLabel.textContent;
        btnCopyCardImg.disabled = true;
        copyCardImgLabel.textContent = '渲染中...';
        try {
          const scale = Number(optExportScale.value) || 2;
          const isTrans = optCardBackdrop.value === 'none';
          const blob = await MathCardRenderer.exportStageToPngBlob(captureStage, { scale, transparent: isTrans });
          if (navigator.clipboard && window.ClipboardItem) {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            btnCopyCardImg.classList.add('copied');
            copyCardImgLabel.textContent = '已复制图片';
            showToast(\`已将 \${scale}x 高清卡片图复制到剪贴板，可直接粘贴至微信 / PPT！\`);
            setTimeout(() => {
              btnCopyCardImg.classList.remove('copied');
              copyCardImgLabel.textContent = origLabel;
            }, 1700);
          } else {
            throw new Error('当前浏览器环境不支持直接写入图片剪贴板，请使用右侧下载 PNG');
          }
        } catch (err) {
          copyCardImgLabel.textContent = origLabel;
          showToast(err && err.message ? err.message : '复制图片失败，请点击下载 PNG');
        } finally {
          btnCopyCardImg.disabled = false;
        }
      });

      btnDownloadCardPng.addEventListener('click', async () => {
        if (!inputArea.value.trim()) {
          showToast('请先输入或载入需要生成图片的内容');
          return;
        }
        btnDownloadCardPng.disabled = true;
        try {
          const scale = Number(optExportScale.value) || 2;
          const isTrans = optCardBackdrop.value === 'none';
          const blob = await MathCardRenderer.exportStageToPngBlob(captureStage, { scale, transparent: isTrans });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = \`mathclean-\${activeCardTheme}-\${scale}x-\${Date.now().toString().slice(-6)}.png\`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
          showToast(\`已导出 \${scale}x 超清无水印 PNG 图片\`);
        } catch (err) {
          showToast('导出 PNG 失败：' + (err && err.message ? err.message : '请使用现代浏览器访问'));
        } finally {
          btnDownloadCardPng.disabled = false;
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
        if (document.activeElement === inputArea) return;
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

        // 载入卡片综合样例或单条公式样例时，自动切到图片卡片视图直观展示效果！
        if (key === 'cardShowcase') {
          optPosterMath.checked = false;
          switchOutputMode('card', false);
        } else if (key === 'posterFormula') {
          optPosterMath.checked = true;
          switchOutputMode('card', false);
        } else {
          optPosterMath.checked = false;
        }
        runTransform(false);
        showToast('已载入演示样例，可自由切换纯文本与多主题图片卡片');
      });

      window.addEventListener('resize', () => {
        if (activeMode === 'card' && inputArea.value.trim()) {
          applyCardThemeAndFrame();
        }
      });

      [optAutoCopy, optPreferHtml, optSubscript, optSpacing].forEach(el => {
        el.addEventListener('change', () => {
          savePrefs();
          runTransform(false);
        });
      });

      optWindowDots.addEventListener('change', () => {
        try { localStorage.setItem('mc_dots_touched', '1'); } catch (_) {}
        savePrefs();
        applyCardThemeAndFrame();
      });

      [optCardBackdrop, optCardWidth, optPosterMath, optExportScale].forEach(el => {
        el.addEventListener('change', () => {
          savePrefs();
          applyCardThemeAndFrame();
        });
      });
    })();
  </script>
</body>
</html>
`;

const outPath = path.join(dir, 'index.html');
fs.writeFileSync(outPath, htmlTemplate, 'utf8');
console.log('Successfully built dual-mode MathClean studio:', outPath);
