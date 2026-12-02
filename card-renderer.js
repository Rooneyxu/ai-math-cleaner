/**
 * Markdown 与数学公式多主题高清卡片渲染与多格式导出模块 (Studio 2.0)
 * 依赖同源全局对象：window.marked, window.katex, window.DOMPurify, window.hljs, window.modernScreenshot
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MathCardRenderer = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const THEME_CATEGORIES = [
    { id: 'all', name: '全部 (14)' },
    { id: 'editorial', name: '简约人文' },
    { id: 'notebook', name: '拟物手账' },
    { id: 'trendy', name: '潮流社媒' },
    { id: 'dark', name: '极客暗黑' }
  ];

  // 四大分类共 14 套高辨识度卡片主题
  const CARD_THEMES = [
    // --- 简约人文 ---
    {
      id: 'minimal-light',
      name: '极简纯白',
      category: 'editorial',
      swatch: 'linear-gradient(135deg, #ffffff 45%, #cbd5e1 100%)',
      defaultBackdrop: 'soft-slate',
      chromeType: 'dots',
      defaultChromeOn: false,
      isDark: false
    },
    {
      id: 'claude-editorial',
      name: '暖陶人文',
      category: 'editorial',
      swatch: 'linear-gradient(135deg, #faf9f5 40%, #d97757 100%)',
      defaultBackdrop: 'terracotta-mist',
      chromeType: 'editorial-bar',
      defaultChromeOn: true,
      isDark: false
    },
    {
      id: 'academic-paper',
      name: '学术论文',
      category: 'editorial',
      swatch: 'linear-gradient(135deg, #fcfbf7 45%, #d6d0c4 100%)',
      defaultBackdrop: 'warm-stone',
      chromeType: 'dots',
      defaultChromeOn: false,
      isDark: false
    },
    {
      id: 'jp-magazine',
      name: '日系杂志',
      category: 'editorial',
      swatch: 'linear-gradient(135deg, #ffffff 40%, #18181b 100%)',
      defaultBackdrop: 'zinc-gallery',
      chromeType: 'magazine',
      defaultChromeOn: true,
      isDark: false
    },

    // --- 拟物手账 ---
    {
      id: 'grid-notebook',
      name: '方格演草本',
      category: 'notebook',
      swatch: 'linear-gradient(135deg, #f8fbff 35%, #93c5fd 100%)',
      defaultBackdrop: 'blueprint-sky',
      chromeType: 'spiral-holes',
      defaultChromeOn: true,
      isDark: false
    },
    {
      id: 'apple-notes',
      name: '苹果备忘录',
      category: 'notebook',
      swatch: 'linear-gradient(135deg, #fffdf7 40%, #eab308 100%)',
      defaultBackdrop: 'warm-sand',
      chromeType: 'apple-notes',
      defaultChromeOn: true,
      isDark: false
    },
    {
      id: 'warm-notion',
      name: '温润笔记',
      category: 'notebook',
      swatch: 'linear-gradient(135deg, #f7f6f3 45%, #d6d3cb 100%)',
      defaultBackdrop: 'warm-sand',
      chromeType: 'dots',
      defaultChromeOn: false,
      isDark: false
    },
    {
      id: 'vintage-parchment',
      name: '复古羊皮纸',
      category: 'notebook',
      swatch: 'linear-gradient(135deg, #f5ecd7 45%, #b89768 100%)',
      defaultBackdrop: 'amber-wood',
      chromeType: 'dots',
      defaultChromeOn: false,
      isDark: false
    },

    // --- 潮流社媒 ---
    {
      id: 'pop-brutalism',
      name: '波普新粗野',
      category: 'trendy',
      swatch: 'linear-gradient(135deg, #fde047 0%, #fb7185 55%, #111827 100%)',
      defaultBackdrop: 'pop-yellow',
      chromeType: 'brutal-bar',
      defaultChromeOn: true,
      isDark: false
    },
    {
      id: 'aurora-glass',
      name: '弥散极光',
      category: 'trendy',
      swatch: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
      defaultBackdrop: 'aurora',
      chromeType: 'dots',
      defaultChromeOn: true,
      isDark: false
    },
    {
      id: 'forest-mint',
      name: '青野森系',
      category: 'trendy',
      swatch: 'linear-gradient(135deg, #ecfdf5 30%, #10b981 100%)',
      defaultBackdrop: 'mint',
      chromeType: 'dots',
      defaultChromeOn: false,
      isDark: false
    },

    // --- 极客暗黑 ---
    {
      id: 'geek-dark',
      name: '深邃极客',
      category: 'dark',
      swatch: 'linear-gradient(135deg, #0d1117 45%, #3b82f6 100%)',
      defaultBackdrop: 'midnight',
      chromeType: 'dots',
      defaultChromeOn: true,
      isDark: true
    },
    {
      id: 'cyber-terminal',
      name: '赛博终端',
      category: 'dark',
      swatch: 'linear-gradient(135deg, #050811 35%, #06b6d4 75%, #a855f7 100%)',
      defaultBackdrop: 'cyber-grid',
      chromeType: 'terminal',
      defaultChromeOn: true,
      isDark: true
    },
    {
      id: 'obsidian-gold',
      name: '黑金奢雅',
      category: 'dark',
      swatch: 'linear-gradient(135deg, #141413 45%, #d4af37 100%)',
      defaultBackdrop: 'obsidian',
      chromeType: 'editorial-bar',
      defaultChromeOn: true,
      isDark: true
    }
  ];

  // 外围画布衬底预设
  const CARD_BACKDROPS = {
    'auto': { name: '主题默认衬底', css: '' },
    'none': { name: '透明无外框 (适合贴 PPT)', css: 'transparent' },
    'aurora': { name: '极光蓝紫', css: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 52%, #ec4899 100%)' },
    'ocean': { name: '深海青蓝', css: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 55%, #1e1b4b 100%)' },
    'mint': { name: '清晨薄荷', css: 'linear-gradient(135deg, #d1fae5 0%, #6ee7b7 50%, #34d399 100%)' },
    'sunset': { name: '落日暖霞', css: 'linear-gradient(135deg, #fb7185 0%, #f59e0b 100%)' },
    'pop-yellow': { name: '波普撞色黄', css: 'linear-gradient(135deg, #fef08a 0%, #fde047 55%, #facc15 100%)' },
    'blueprint-sky': { name: '手账晴空蓝', css: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)' },
    'terracotta-mist': { name: '暖陶莫兰迪', css: 'linear-gradient(135deg, #efeae1 0%, #e5ddd0 100%)' },
    'zinc-gallery': { name: '画廊浅灰', css: 'linear-gradient(135deg, #f4f4f5 0%, #e4e4e7 100%)' },
    'soft-slate': { name: '素雅雾灰', css: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)' },
    'midnight': { name: '深空暗夜', css: 'radial-gradient(circle at 20% 15%, #1e293b 0%, #090d16 70%)' },
    'cyber-grid': { name: '赛博霓虹夜', css: 'linear-gradient(135deg, #090d16 0%, #1e1b4b 55%, #0f172a 100%)' },
    'obsidian': { name: '曜石暗金', css: 'linear-gradient(135deg, #272624 0%, #121210 100%)' },
    'warm-stone': { name: '学术米灰', css: 'linear-gradient(135deg, #ece8df 0%, #dcd6c8 100%)' },
    'warm-sand': { name: '柔和暖沙', css: 'linear-gradient(135deg, #edeae2 0%, #ddd8cc 100%)' },
    'amber-wood': { name: '古籍暖棕', css: 'linear-gradient(135deg, #856a4b 0%, #59442d 100%)' }
  };

  function getThemeById(themeId) {
    return CARD_THEMES.find(t => t.id === themeId) || CARD_THEMES[0];
  }

  function resolveBackdropCss(themeId, backdropKey) {
    if (backdropKey === 'none') return 'transparent';
    const effectiveKey = (!backdropKey || backdropKey === 'auto')
      ? getThemeById(themeId).defaultBackdrop
      : backdropKey;
    return (CARD_BACKDROPS[effectiveKey] || CARD_BACKDROPS['soft-slate']).css;
  }

  /**
   * 按顶层 `---` 分隔线将 Markdown 安全切分为多张连续卡片（忽略代码块、多行 $$ 公式块与表格分隔行）
   */
  function splitMarkdownIntoSlides(markdownText) {
    if (!markdownText || !markdownText.trim()) return [];
    const lines = markdownText.replace(/\r\n?/g, '\n').split('\n');
    const slides = [];
    let buf = [];
    let inCode = false;
    let inMath = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) {
        inCode = !inCode;
        buf.push(line);
        continue;
      }
      if (!inCode && /^\s*\$\$\s*$/.test(line)) {
        inMath = !inMath;
        buf.push(line);
        continue;
      }
      if (!inCode && !inMath && /^\s*---+\s*$/.test(line)) {
        if (buf.join('\n').trim().length > 0) {
          slides.push(buf.join('\n').trim());
          buf = [];
        }
        continue;
      }
      buf.push(line);
    }

    const tail = buf.join('\n').trim();
    if (tail.length > 0 || slides.length === 0) {
      if (tail.length > 0) slides.push(tail);
    }
    return slides;
  }

  /**
   * 渲染主题专属结构化顶栏（Chrome）与自定义页眉文案
   */
  function renderThemeChromeHtml(themeId, options = {}) {
    const theme = getThemeById(themeId);
    const showChrome = options.showChrome !== undefined ? !!options.showChrome : !!theme.defaultChromeOn;
    const headerText = (options.headerText || '').trim();
    const safeHeader = escapeHtml(headerText);

    if (!showChrome && !safeHeader) return '';

    if (showChrome) {
      switch (theme.chromeType) {
        case 'apple-notes': {
          const label = safeHeader || '备忘录';
          return `<div class="mc-chrome mc-chrome-notes">
            <span class="mc-notes-back"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>${label}</span>
            <span class="mc-notes-more">•••</span>
          </div>`;
        }
        case 'spiral-holes': {
          const holes = Array(9).fill('<span class="mc-hole"></span>').join('');
          return `<div class="mc-chrome mc-chrome-spiral">
            <div class="mc-holes-row">${holes}</div>
            ${safeHeader ? `<div class="mc-spiral-tag">${safeHeader}</div>` : ''}
          </div>`;
        }
        case 'terminal': {
          const cmdTitle = safeHeader || 'zsh — mathclean';
          return `<div class="mc-chrome mc-chrome-terminal">
            <span class="mc-dots"><span class="mc-dot mc-dot-r"></span><span class="mc-dot mc-dot-y"></span><span class="mc-dot mc-dot-g"></span></span>
            <span class="mc-term-title">&gt;_ ${cmdTitle}</span>
            <span class="mc-term-spacer"></span>
          </div>`;
        }
        case 'magazine': {
          const issueTitle = safeHeader || 'EDITORIAL · NOTE';
          return `<div class="mc-chrome mc-chrome-magazine">
            <div class="mc-mag-row">
              <span class="mc-mag-brand">${issueTitle}</span>
              <span class="mc-mag-mark">✦</span>
            </div>
            <div class="mc-mag-double-rule"></div>
          </div>`;
        }
        case 'editorial-bar': {
          const barTitle = safeHeader || (themeId === 'obsidian-gold' ? 'COLLECTION' : 'KNOWLEDGE CARD');
          return `<div class="mc-chrome mc-chrome-editorial">
            <span class="mc-ed-accent-dot"></span>
            <span class="mc-ed-label">${barTitle}</span>
          </div>`;
        }
        case 'brutal-bar': {
          const popTitle = safeHeader || 'FEATURED NOTE';
          return `<div class="mc-chrome mc-chrome-brutal">
            <span class="mc-dots"><span class="mc-dot mc-dot-r"></span><span class="mc-dot mc-dot-y"></span><span class="mc-dot mc-dot-g"></span></span>
            <span class="mc-brutal-badge">${popTitle}</span>
          </div>`;
        }
        default: {
          return `<div class="mc-chrome mc-window-bar">
            <span class="mc-dots"><span class="mc-dot mc-dot-r"></span><span class="mc-dot mc-dot-y"></span><span class="mc-dot mc-dot-g"></span></span>
            ${safeHeader ? `<span class="mc-custom-header-text">${safeHeader}</span>` : ''}
          </div>`;
        }
      }
    }

    // 仅填写了自定义页眉且关闭了装饰顶栏时
    return `<div class="mc-chrome mc-header-minimal">
      <span class="mc-custom-header-text">${safeHeader}</span>
    </div>`;
  }

  /**
   * 渲染可选页脚落款与多卡页码角标（默认皆空则完全不渲染，零水印）
   */
  function renderCardFooterHtml(options = {}) {
    const footerText = escapeHtml((options.footerText || '').trim());
    const showPageNum = !!options.showPageNum && options.slideTotal > 1;
    const pageLabel = showPageNum
      ? `${String(options.slideIndex + 1).padStart(2, '0')} / ${String(options.slideTotal).padStart(2, '0')}`
      : '';

    if (!footerText && !pageLabel) return '';

    return `<div class="mc-card-footer">
      <span class="mc-footer-author">${footerText}</span>
      ${pageLabel ? `<span class="mc-footer-page">${pageLabel}</span>` : ''}
    </div>`;
  }

  /**
   * 保护式提取代码块与数学公式，交由 marked + KaTeX + DOMPurify 渲染为安全的卡片内部 HTML
   */
  function renderMarkdownWithMathToHtml(markdownText, katexInstance, markedInstance, purifyInstance) {
    if (!markdownText || !markdownText.trim()) return '';

    const mathVault = [];
    const codeFenceVault = [];

    function pushMath(tex, displayMode) {
      const idx = mathVault.length;
      mathVault.push({ tex: tex.trim(), displayMode });
      return `%%MCFORMULATOKEN${idx}END%%`;
    }

    let stage = markdownText.replace(/```([A-Za-z0-9_+-]*)[ \t]*\n([\s\S]*?)```/g, (full, lang, body) => {
      const lower = (lang || '').toLowerCase();
      if (lower === 'math' || lower === 'latex' || lower === 'katex') {
        return '\n\n' + pushMath(body, true) + '\n\n';
      }
      const idx = codeFenceVault.length;
      codeFenceVault.push(full);
      return `%%MCCODEFENCE${idx}END%%`;
    });

    const inlineCodeVault = [];
    stage = stage.replace(/`([^`\n]+)`/g, (full) => {
      const idx = inlineCodeVault.length;
      inlineCodeVault.push(full);
      return `%%MCINLINECODE${idx}END%%`;
    });

    stage = stage.replace(/\\begin\{(equation\*?|align\*?|gather\*?)\}([\s\S]+?)\\end\{\1\}/g, (full, env, inner) => {
      const body = env.startsWith('equation') ? inner.replace(/\\label\{[^}]*\}/g, '').trim() : full;
      return '\n\n' + pushMath(body, true) + '\n\n';
    });
    stage = stage.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => '\n\n' + pushMath(tex, true) + '\n\n');
    stage = stage.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => '\n\n' + pushMath(tex, true) + '\n\n');

    stage = stage.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => pushMath(tex, false));
    stage = stage.replace(/(^|[^\\$])\$(?![ \t])([^$]+?)(?<![ \t])\$/g, (match, prefix, tex) => {
      if (!tex || !tex.trim()) return match;
      if (!tex.includes('\n')) {
        if (/^\d+([.,]\d+)?\s+[a-zA-Z]/.test(tex)) return match;
        return prefix + pushMath(tex, false);
      }
      if (/\n[ \t]*\n/.test(tex)) return match;
      if (/^\s*\d+([.,]\d+)?(\s|$)/.test(tex)) return match;
      if (tex.split('\n').length > 16 || !/[\\^_{}=]/.test(tex)) return match;
      const promoteDisplay = /\\(boxed|begin)\b/.test(tex);
      return prefix + pushMath(tex, promoteDisplay);
    });

    stage = stage.replace(/%%MCINLINECODE(\d+)END%%/g, (_, id) => inlineCodeVault[Number(id)]);
    stage = stage.replace(/%%MCCODEFENCE(\d+)END%%/g, (_, id) => codeFenceVault[Number(id)]);

    let html = markedInstance
      ? markedInstance.parse(stage, { gfm: true, breaks: true })
      : stage.replace(/\n/g, '<br/>');

    html = html.replace(/<p>\s*(%%MCFORMULATOKEN\d+END%%)\s*<\/p>/g, '$1');
    html = html.replace(/%%MCFORMULATOKEN(\d+)END%%/g, (_, id) => {
      const item = mathVault[Number(id)];
      if (!item) return '';
      if (katexInstance && typeof katexInstance.renderToString === 'function') {
        try {
          const rendered = katexInstance.renderToString(item.tex, {
            displayMode: item.displayMode,
            throwOnError: false,
            strict: false,
            trust: false,
            output: 'html'
          });
          return item.displayMode
            ? `<div class="mc-math-block">${rendered}</div>`
            : `<span class="mc-math-inline">${rendered}</span>`;
        } catch (_) {
          return `<code>${escapeHtml(item.tex)}</code>`;
        }
      }
      return `<code>${escapeHtml(item.tex)}</code>`;
    });

    if (purifyInstance && typeof purifyInstance.sanitize === 'function') {
      html = purifyInstance.sanitize(html, {
        ADD_TAGS: ['svg', 'path', 'line', 'rect', 'circle', 'g', 'defs', 'clipPath', 'use'],
        ADD_ATTR: ['style', 'class', 'viewBox', 'd', 'fill', 'stroke', 'stroke-width', 'width', 'height', 'preserveAspectRatio', 'xmlns', 'aria-hidden']
      });
    }

    return html;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * 对卡片容器内的代码块应用 highlight.js 语法高亮，并对超宽独立公式做自适应等比居中缩放防截断
   */
  function enhanceRenderedCardDom(cardBodyEl, hljsInstance) {
    if (!cardBodyEl) return;

    if (hljsInstance && typeof hljsInstance.highlightElement === 'function') {
      cardBodyEl.querySelectorAll('pre code').forEach(block => {
        if (!block.dataset.highlighted) {
          try {
            hljsInstance.highlightElement(block);
          } catch (_) {}
        }
      });
    }

    const maxW = cardBodyEl.clientWidth;
    if (maxW > 80) {
      cardBodyEl.querySelectorAll('.mc-math-block').forEach(box => {
        const innerKatex = box.querySelector('.katex');
        if (!innerKatex) return;

        const existingFit = box.querySelector('.mc-math-fit');
        if (existingFit) {
          existingFit.style.width = '';
          existingFit.style.height = '';
        }
        box.style.height = '';
        box.style.display = 'block';
        innerKatex.style.display = 'inline-block';
        innerKatex.style.transform = '';
        innerKatex.style.transformOrigin = '';

        const naturalW = innerKatex.scrollWidth || innerKatex.offsetWidth;
        const naturalH = innerKatex.offsetHeight;
        const availW = maxW - 8;

        if (naturalW > availW && availW > 40) {
          const ratio = Math.max(0.42, availW / naturalW);
          const scaledW = Math.floor(naturalW * ratio);
          const scaledH = Math.ceil(naturalH * ratio);

          let fitWrap = box.querySelector('.mc-math-fit');
          if (!fitWrap) {
            fitWrap = cardBodyEl.ownerDocument.createElement('div');
            fitWrap.className = 'mc-math-fit';
            fitWrap.style.margin = '0 auto';
            fitWrap.style.position = 'relative';
            fitWrap.style.textAlign = 'left';
            const displayParent = innerKatex.closest('.katex-display') || innerKatex;
            box.replaceChildren(fitWrap);
            fitWrap.appendChild(displayParent);
            if (displayParent !== innerKatex) {
              displayParent.style.margin = '0';
              displayParent.style.textAlign = 'left';
            }
          }
          fitWrap.style.width = `${scaledW}px`;
          fitWrap.style.height = `${scaledH}px`;
          innerKatex.style.whiteSpace = 'nowrap';
          innerKatex.style.transformOrigin = 'left top';
          innerKatex.style.transform = `scale(${ratio.toFixed(4)})`;
        }
      });
    }
  }

  /**
   * 导出指定舞台节点为高清 PNG Blob
   */
  async function exportStageToPngBlob(stageEl, options = {}) {
    if (!stageEl || typeof modernScreenshot === 'undefined') {
      throw new Error('截图引擎尚未就绪');
    }
    const scale = options.scale || 2;
    const isTransparent = !!options.transparent;

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const blob = await modernScreenshot.domToBlob(stageEl, {
      scale,
      type: 'image/png',
      backgroundColor: isTransparent ? null : undefined
    });
    if (!blob) throw new Error('生成 PNG 图片数据失败');
    return blob;
  }

  /**
   * 导出指定舞台节点为内嵌数学字体的无损 SVG 矢量 Blob
   */
  async function exportStageToSvgBlob(stageEl, options = {}) {
    if (!stageEl || typeof modernScreenshot === 'undefined') {
      throw new Error('矢量导出引擎尚未就绪');
    }
    const isTransparent = !!options.transparent;

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const dataUrl = await modernScreenshot.domToSvg(stageEl, {
      scale: 1,
      backgroundColor: isTransparent ? null : undefined
    });
    if (!dataUrl) throw new Error('生成 SVG 矢量图失败');
    const res = await fetch(dataUrl);
    return await res.blob();
  }

  /**
   * 按指定的 6 种 LaTeX 定界符格式包装公式源码
   * formatMode: 'raw' | 'inline-dollar' | 'display-dollar' | 'inline-paren' | 'display-bracket' | 'equation'
   */
  function formatLatexWithDelimiter(tex, formatMode = 'raw') {
    let core = String(tex || '').trim();
    if (!core) return '';

    // 剥离可能已包裹的外层定界符，统一拿到纯净内核再按目标格式包裹
    if (core.startsWith('$$') && core.endsWith('$$') && core.length > 4) {
      core = core.slice(2, -2).trim();
    } else if (core.startsWith('$') && core.endsWith('$') && core.length > 2) {
      core = core.slice(1, -1).trim();
    } else if (core.startsWith('\\[') && core.endsWith('\\]')) {
      core = core.slice(2, -2).trim();
    } else if (core.startsWith('\\(') && core.endsWith('\\)')) {
      core = core.slice(2, -2).trim();
    } else {
      const eqMatch = core.match(/^\\begin\{equation\*?\}([\s\S]*?)\\end\{equation\*?\}$/);
      if (eqMatch) core = eqMatch[1].trim();
    }

    switch (formatMode) {
      case 'inline-dollar':
        return `$${core}$`;
      case 'display-dollar':
        return core.includes('\n') ? `$$\n${core}\n$$` : `$$ ${core} $$`;
      case 'inline-paren':
        return `\\(${core}\\)`;
      case 'display-bracket':
        return core.includes('\n') ? `\\[\n${core}\n\\]` : `\\[ ${core} \\]`;
      case 'equation':
        return `\\begin{equation}\n${core}\n\\end{equation}`;
      case 'raw':
      default:
        return core;
    }
  }

  /**
   * 将单条 LaTeX 公式转换为 Microsoft Word / WPS 原生可直接粘贴识别的纯净 MathML XML
   * （剥离外层 span 与 KaTeX 附带的 <annotation> 源码尾巴，防止粘贴进 Word 时出现残留源码字符串）
   */
  function latexToWordMathML(tex, katexInstance) {
    const core = formatLatexWithDelimiter(tex, 'raw');
    if (!core || !katexInstance || typeof katexInstance.renderToString !== 'function') {
      return '';
    }
    const rawHtml = katexInstance.renderToString(core, {
      output: 'mathml',
      displayMode: true,
      throwOnError: false,
      strict: false,
      trust: false
    });
    const mathMatch = rawHtml.match(/<math[\s\S]*?<\/math>/);
    if (!mathMatch) return '';

    let mathXml = mathMatch[0]
      .replace(/<annotation(?:-xml)?[\s\S]*?<\/annotation(?:-xml)?>/g, '')
      .replace(/<semantics>\s*([\s\S]*?)\s*<\/semantics>/g, '$1');

    if (!/xmlns=/.test(mathXml)) {
      mathXml = mathXml.replace('<math', '<math xmlns="http://www.w3.org/1998/Math/MathML"');
    }
    return mathXml.trim();
  }

  return {
    THEME_CATEGORIES,
    CARD_THEMES,
    CARD_BACKDROPS,
    getThemeById,
    resolveBackdropCss,
    splitMarkdownIntoSlides,
    renderThemeChromeHtml,
    renderCardFooterHtml,
    renderMarkdownWithMathToHtml,
    enhanceRenderedCardDom,
    exportStageToPngBlob,
    exportStageToSvgBlob,
    formatLatexWithDelimiter,
    latexToWordMathML
  };
});
