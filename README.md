# Design Skills

[中文](#安装) · [English](#installation) · [SKILL.md](ui-designer/SKILL.md) · [Releases](https://github.com/ccwbb78/design-skills/releases)

**让模型自己选视觉方向，把间距、对齐和可读性做准。** `ui-designer` 用于设计、实现和评审网站、手机 App 与桌面软件。先看内容和操作，再决定哪里值得大胆、哪里需要克制。品牌指定蓝紫色也可以保留。

**One UI design skill for web, mobile and desktop.** Give the model freedom over composition, colour and interaction, with concrete checks for spacing, type, contrast and input methods.

## 动效 · Motion

默认给主要内容或操作结果设计一段鲜明的动作。可以直接要求「动效克制些」「只做操作反馈」或「关闭动效」。系统启用减少动态效果时，保留清晰的静态反馈。

[查看动效演示 / Watch the demo](https://github.com/ccwbb78/design-skills/releases/download/v1.1.0/motion.mp4) · [按场景选组件 / Motion guide](ui-designer/references/motion.md)

Expressive motion is the default. Ask for subtler feedback or a static interface. All three demos respect reduced motion.

## 三个可交互实例 · Examples

[下载全部示例 / Download demos](https://github.com/ccwbb78/design-skills/releases/latest/download/examples.zip) · 解压后打开任一目录中的 `index.html`。均为离线浏览器原型，无需构建。
Unzip and open any example’s `index.html` in a browser. No build step or network required.

### [Offprint](examples/offprint) · 版画档案 / Print archive

用箭头或目录切换三张原创图版。斜向揭幕模拟油墨铺过纸面的过程，标题分组跟进，回翻时方向反转。
Browse three original prints. The artwork sets the scale, with print details below the plate on narrow screens.

![Offprint 版画档案的落日图版 / Tidal Forms in the print archive](images/offprint.png)

### [Loom](examples/loom) · 桌面曲线编辑器 / Desktop curve editor

切换预设看线条依次旋开。拖动时画布立即响应，复制成功后图标变成对勾。浏览器不允许写入剪贴板时仍可导出 SVG。
Choose a preset, tune the geometry and stroke, then export the result as a transparent SVG.

![Loom 的画布、预设和参数面板 / Loom workspace with a generated line drawing](images/loom.png)

### [汐渡](examples/ferry) · 手机时刻表 / Mobile ferry timetable

交换港口，观察两端地名错身换位。连点日期看选中标记跟随，再打开班次详情。航线与时间均为虚构。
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

- [React Bits](https://reactbits.dev/get-started/index) · [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs) · [Bencho](https://bencho.dev/) · 分组入场、选中态跟随和弹性反馈的设计参考，示例独立实现 / Motion references, independently implemented
- [Morphicons](https://www.morphicons.com/docs) · Loom 的复制图标使用 [MIT 授权](examples/loom/vendor/morphicons.LICENSE)的 `morphicons@2.0.2`。离线版由 esbuild 0.28.2 将 `morphicons/dom` 的 `createMorph` 打包为全局变量 `Morphicons` / Bundled for offline copy feedback
- [Linear 设计复盘](https://linear.app/now/how-we-redesigned-the-linear-ui) · 面板、导航与工作区的主次和密度 / Panel hierarchy and density
- [IBM Carbon](https://carbondesignsystem.com/elements/spacing/overview/) · 用间距表达分组 / Grouping through spacing
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Android Accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps) · 触控目标 / Touch targets
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · 对比度、焦点与重排 / Contrast, focus and reflow

<details>
<summary>旧版展示 / Earlier screenshots</summary>

[科技产品页 / Hardware](images/1.png) · [品牌产品页 / Brand](images/2.png) · [原始页面 / Original](images/3.png)
</details>

MIT License
