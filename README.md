# MathClean · AI 公式乱码清洗 & 14 主题知识卡片工坊 (Studio 2.0)

在线体验：**https://rooneyxu.github.io/ai-math-cleaner/**

一站式解决 AI 网页数学公式复制乱码与高颜值卡片分享难题：
1. **📝 纯文本 Unicode 清洗**：消除从 ChatGPT、Claude、Gemini、DeepSeek 网页框选复制产生的**双倍公式重影、句子碎裂断行、修饰符脱落与 `U+200B` 零宽乱码**，或将原始 LaTeX 转为干净纯文本，直接粘贴进 Word、PPT 文本框或微信。
2. **🖼️ 14 主题 Markdown & 公式卡片工坊**：将 Markdown、LaTeX 公式乃至网页乱码实时渲染为教科书级 **KaTeX 数学排版卡片**，涵盖四大分类 **14 套专属结构与肌理主题**（方格演草本、苹果备忘录、波普新粗野、暖陶人文、日系杂志、学术三线表、弥散极光、赛博终端、黑金奢雅等），支持 **按 `---` 拆分为小红书多页卡片**、独立字体/代码块配色微调，以及 **2x/3x 超清 PNG 与无损 SVG 矢量图零水印导出**。

---

## 开发与测试

```powershell
# 运行全部 28 项自动化验收测试
node cleaner.test.js

# 重新构建 index.html
node build.js
```
