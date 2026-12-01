/**
 * Markdown 与数学公式多主题高清卡片渲染与导出模块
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

  // 6 套精选卡片主题元数据
  const CARD_THEMES = [
    {
      id: 'minimal-light',
      name: '极简纯白',
      swatch: 'linear-gradient(135deg, #ffffff 45%, #e2e8f0 100%)',
      defaultBackdrop: 'soft-slate',
      isDark: false
    },
    {
      id: 'geek-dark',
      name: '深邃极客',
      swatch: 'linear-gradient(135deg, #0d1117 45%, #312e81 100%)',
      defaultBackdrop: 'midnight',
      isDark: true
    },
    {
      id: 'academic-paper',
      name: '学术论文',
      swatch: 'linear-gradient(135deg, #fcfbf7 45%, #e7e2d3 100%)',
      defaultBackdrop: 'warm-stone',
      isDark: false
    },
    {
      id: 'aurora-glass',
      name: '弥散极光',
      swatch: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
      defaultBackdrop: 'aurora',
      isDark: false
    },
    {
      id: 'warm-notion',
      name: '温润笔记',
      swatch: 'linear-gradient(135deg, #f7f6f3 45%, #e3e1da 100%)',
      defaultBackdrop: 'warm-sand',
      isDark: false
    },
    {
      id: 'vintage-parchment',
      name: '复古羊皮纸',
      swatch: 'linear-gradient(135deg, #f5ecd7 45%, #d6c198 100%)',
      defaultBackdrop: 'amber-wood',
      isDark: false
    }
  ];

  // 外围画布衬底预设
  const CARD_BACKDROPS = {
    'auto': { name: '主题默认衬底', css: '' },
    'none': { name: '透明无外框 (适合贴 PPT)', css: 'transparent' },
    'aurora': { name: '极光蓝紫', css: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 52%, #ec4899 100%)' },
    'ocean': { name: '深海青蓝', css: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 55%, #1e1b4b 100%)' },
    'mint': { name: '清晨薄荷', css: 'linear-gradient(135deg, #10b981 0%, #059669 45%, #0f766e 100%)' },
    'sunset': { name: '落日暖霞', css: 'linear-gradient(135deg, #f43f5e 0%, #f59e0b 100%)' },
    'soft-slate': { name: '素雅雾灰', css: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)' },
    'midnight': { name: '深空暗夜', css: 'radial-gradient(circle at 20% 15%, #1e293b 0%, #090d16 70%)' },
    'warm-stone': { name: '学术米灰', css: 'linear-gradient(135deg, #ece8df 0%, #dcd6c8 100%)' },
    'warm-sand': { name: '柔和暖沙', css: 'linear-gradient(135deg, #edeae2 0%, #ddd8cc 100%)' },
    'amber-wood': { name: '古籍暖棕', css: 'linear-gradient(135deg, #856a4b 0%, #59442d 100%)' }
  };

  function resolveBackdropCss(themeId, backdropKey) {
    if (backdropKey === 'none') return 'transparent';
    const effectiveKey = (!backdropKey || backdropKey === 'auto')
      ? ((CARD_THEMES.find(t => t.id === themeId) || CARD_THEMES[0]).defaultBackdrop)
      : backdropKey;
    return (CARD_BACKDROPS[effectiveKey] || CARD_BACKDROPS['soft-slate']).css;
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

    // 1. 优先保护围栏代码块（其中 ```math 或 ```latex 直接按块级公式渲染，其余代码块原样保护防内部 $ 被误解析）
    let stage = markdownText.replace(/```([A-Za-z0-9_+-]*)[ \t]*\n([\s\S]*?)```/g, (full, lang, body) => {
      const lower = (lang || '').toLowerCase();
      if (lower === 'math' || lower === 'latex' || lower === 'katex') {
        return '\n\n' + pushMath(body, true) + '\n\n';
      }
      const idx = codeFenceVault.length;
      codeFenceVault.push(full);
      return `%%MCCODEFENCE${idx}END%%`;
    });

    // 2. 保护行内反引号代码 `...`
    const inlineCodeVault = [];
    stage = stage.replace(/`([^`\n]+)`/g, (full) => {
      const idx = inlineCodeVault.length;
      inlineCodeVault.push(full);
      return `%%MCINLINECODE${idx}END%%`;
    });

    // 3. 提取块级公式 $$...$$ 与 \[...\]
    stage = stage.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => '\n\n' + pushMath(tex, true) + '\n\n');
    stage = stage.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => '\n\n' + pushMath(tex, true) + '\n\n');

    // 4. 提取行内公式 \(...\) 与 $...$（避开转义 \$ 与货币金额 "$100 to $200"）
    stage = stage.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => pushMath(tex, false));
    stage = stage.replace(/(^|[^\\$])\$(?!\s)([^\n$]+?)(?<!\s)\$/g, (match, prefix, tex) => {
      if (/^\d+([.,]\d+)?\s+[a-zA-Z]/.test(tex)) return match;
      return prefix + pushMath(tex, false);
    });

    // 5. 恢复围栏代码块与行内代码供 marked 解析
    stage = stage.replace(/%%MCINLINECODE(\d+)END%%/g, (_, id) => inlineCodeVault[Number(id)]);
    stage = stage.replace(/%%MCCODEFENCE(\d+)END%%/g, (_, id) => codeFenceVault[Number(id)]);

    // 6. 执行 Markdown 解析（GFM 表格、列表、换行、引用块）
    let html = markedInstance
      ? markedInstance.parse(stage, { gfm: true, breaks: true })
      : stage.replace(/\n/g, '<br/>');

    // 7. 将公式令牌回填为 KaTeX HTML（若仅含块级公式的 <p> 包裹，剥离多余外层 <p> 避免非法嵌套）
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
            output: 'html' // 仅输出纯正视觉排版层，不仅体积轻巧且截图零重影干扰！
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

    // 8. 安全净化（保留 SVG path 与 KaTeX 样式内联 style）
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
   * 对卡片容器内的代码块应用 highlight.js 语法高亮，并对超宽公式做自适应缩放防截断
   */
  function enhanceRenderedCardDom(cardBodyEl, hljsInstance) {
    if (!cardBodyEl) return;

    if (hljsInstance && typeof hljsInstance.highlightElement === 'function') {
      cardBodyEl.querySelectorAll('pre code').forEach(block => {
        try {
          hljsInstance.highlightElement(block);
        } catch (_) {}
      });
    }

    // 自适应等比缩放超长独立公式并精确修正几何包围盒，确保在任何卡片宽度下 100% 水平居中且右侧零裁切
    const maxW = cardBodyEl.clientWidth;
    if (maxW > 80) {
      cardBodyEl.querySelectorAll('.mc-math-block').forEach(box => {
        const innerKatex = box.querySelector('.katex');
        if (!innerKatex) return;
        // 先还原初始测量态（含重置已存在的 .mc-math-fit 包裹盒尺寸，确保切换宽度或字号时重新精确测量）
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
          const ratio = Math.max(0.45, availW / naturalW);
          const scaledW = Math.floor(naturalW * ratio);
          const scaledH = Math.ceil(naturalH * ratio);

          // 使用精确尺寸居中包裹盒承载 left-top 原点缩放后的公式，杜绝布局盒偏右溢出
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
   * 导出当前卡片舞台为 PNG Blob
   */
  async function exportStageToPngBlob(stageEl, options = {}) {
    if (!stageEl || typeof modernScreenshot === 'undefined') {
      throw new Error('截图引擎尚未就绪');
    }
    const scale = options.scale || 2;
    const isTransparent = !!options.transparent;

    // 等待浏览器 WebFont（含 KaTeX woff2）完全加载完毕，杜绝首次导出字体未就绪
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const blob = await modernScreenshot.domToBlob(stageEl, {
      scale,
      type: 'image/png',
      backgroundColor: isTransparent ? null : undefined
    });
    if (!blob) throw new Error('生成图片数据失败');
    return blob;
  }

  return {
    CARD_THEMES,
    CARD_BACKDROPS,
    resolveBackdropCss,
    renderMarkdownWithMathToHtml,
    enhanceRenderedCardDom,
    exportStageToPngBlob
  };
});
