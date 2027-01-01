# Design Skills

[中文](#安装) · [English](#installation) · [SKILL.md](ui-designer/SKILL.md) · [Releases](https://github.com/ccwbb78/design-skills/releases)

**让模型自己选视觉方向，把间距、对齐和可读性做准。** `ui-designer` 用于设计、实现和评审网站、手机 App 与桌面软件。先看内容和操作，再决定哪里值得大胆、哪里需要克制。品牌指定蓝紫色也可以保留。

**One UI design skill for web, mobile and desktop.** Give the model freedom over composition, colour and interaction, with concrete checks for spacing, type, contrast and input methods.

## 三个可交互实例 · Examples

[下载全部示例 / Download demos](https://github.com/ccwbb78/design-skills/releases/latest/download/examples.zip) · 解压后打开任一目录中的 `index.html`。均为离线浏览器原型，无需构建。
Unzip and open any example’s `index.html` in a browser. No build step or network required.

### [Offprint](examples/offprint) · 版画档案 / Print archive

让作品决定页面比例。衬线标题与图版分栏，窄屏先看画，再读工艺。用箭头或目录切换三张原创图版。
Browse three original prints. The artwork sets the scale, with print details below the plate on narrow screens.

![Offprint 版画档案的落日图版 / Tidal Forms in the print archive](images/offprint.png)

### [Loom](examples/loom) · 桌面曲线编辑器 / Desktop curve editor

预设和检查器分居两侧，中心画布随窗口伸缩。切换预设，调节曲线、颜色和线宽，导出透明 SVG。
Choose a preset, tune the geometry and stroke, then export the result as a transparent SVG.

![Loom 的画布、预设和参数面板 / Loom workspace with a generated line drawing](images/loom.png)

### [汐渡](examples/ferry) · 手机时刻表 / Mobile ferry timetable

按列比较出发和到达时间，整行可点。交换港口、切换日期，试试停航、无班次和详情抽屉。航线与时间均为虚构。
Swap ports, change dates and inspect a sailing. Includes cancellations and an unpublished schedule. All travel data is fictional.

<p>
  <img src="images/ferry.png" width="42%" alt="汐渡班次列表 / Sailing times">
  <img src="images/ferry-detail.png" width="42%" alt="班次详情 / Departure details">
</p>

## 安装

[下载 ui-designer.zip](https://github.com/ccwbb78/design-skills/releases/latest/download/ui-designer.zip)，解压后把 `ui-designer` 整个文件夹放到下列位置之一。更新已有同名技能前请保留本地改动。示例与截图无需安装。

| 客户端 / Client | 安装后的路径 / Installed path |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/ui-designer/SKILL.md` |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/ui-designer/SKILL.md` |

在新会话中描述任务，或显式调用技能。例如在 Claude Code 中输入

> /ui-designer 为剧场舞监设计一张暗场使用的平板提示表。要能用键盘插入临时提示，避免演出中误推进。

## Installation

[Download ui-designer.zip](https://github.com/ccwbb78/design-skills/releases/latest/download/ui-designer.zip). Unzip and copy the `ui-designer` folder to the skills directory for your client, as shown above. Preserve any local changes when upgrading. The examples are optional.

Start a new session and describe the task. For example, in Codex try

> $ui-designer Review this desktop photo editor. Keep the existing brand, make batch selection easier to see, and check the keyboard workflow at narrow widths.

The [npm package on GitHub Packages](https://github.com/ccwbb78/design-skills/packages) includes `ui-designer/` and `examples/`. With registry access, install via `npm install @ccwbb78/design-skills --registry=https://npm.pkg.github.com` and copy the skill from `node_modules/@ccwbb78/design-skills/`. The release ZIP is available without registry credentials.

## 设计参考 · Design references

- [Linear 设计复盘](https://linear.app/now/how-we-redesigned-the-linear-ui) · 面板、导航与工作区的主次和密度 / Panel hierarchy and density
- [IBM Carbon](https://carbondesignsystem.com/elements/spacing/overview/) · 用间距表达分组 / Grouping through spacing
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Android Accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps) · 触控目标 / Touch targets
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · 对比度、焦点与重排 / Contrast, focus and reflow

<details>
<summary>旧版展示 / Earlier screenshots</summary>

[科技产品页 / Hardware](images/1.png) · [品牌产品页 / Brand](images/2.png) · [原始页面 / Original](images/3.png)
</details>

MIT License
