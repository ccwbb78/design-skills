# 动效与组件

先看项目已有的动画工具。按最重要的状态变化选一条，复杂效果优先复用匹配的组件，简单反馈用平台原生能力。引入前核对当前 API、依赖、许可和包体。保留已有技术栈。

## 从触发到落点

| 需要解决的问题 | 可以直接尝试的动作 | 适用边界 |
| --- | --- | --- |
| 首屏如何把视线引向作品？ | [React Bits](https://reactbits.dev/get-started/index) 的 [Split Text](https://reactbits.dev/text-animations/split-text) 按词或行错峰，和主图同向揭开。滚动叙事可选 [Animated Content](https://reactbits.dev/animations/animated-content)。 | 中文按语义分组，保留完整可访问名称。首屏只编排重点，长文、表格和返回页面保留阅读位置。 |
| 切换后我在哪？ | [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs) 的 [Tab Bar](https://liquidglass.onemorethink.dev/docs/tab-bar) 让选中标记跟手移动，加速时略拉长，释放后贴合目标。菜单从触发按钮展开。 | 先做位置连续。仅在有背景层次、对比可靠时加折射。React 版按文档接入，缺 WebGL2 时保留实色选中态。 |
| 操作是否生效？ | [Bencho](https://bencho.dev/) 的 [Elastic slider](https://bencho.dev/blocks/elastic-slider) 让越界位移逐渐遇阻，松手回弹。参考 [Copy field](https://bencho.dev/blocks/copy-field)，复制成功后原位确认。 | 视觉可越界，值要钳制。精确输入不加惯性。失败时显示原因与重试，未获结果前不展示成功。 |
| 同一控件如何表达两种状态？ | [Morphicons](https://www.morphicons.com/docs) 用同一 SVG 路径在播放与暂停、展开与收起之间变形。快速切换时复用实例，保持运动连续。 | 图标随真实状态变化，按钮名称和选中语义同步更新。无关操作别互变，图标素材单独核对授权。 |

## 实现和验收

- 试播起点可取按压 90–150 ms、切换 180–320 ms、主视觉 450–800 ms，同组错峰 30–60 ms。长列表限制总时长。拖动直连指针，释放才缓动，减速收尾。多看一次连续操作再调节。
- React 项目从官方组件页按栈选择源码和依赖。[React Bits 许可](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) 限制组件本身的再分发。Bencho 按页面授权使用。跨栈时迁移行为，用原生动画重做。
- 原生 Web 可用 Web Animations API。Morphicons 2.x 从 `morphicons/dom` 引入 `createMorph`，用 `createMorph(path, initial, { reducedMotion: "user" })` 初始化，切换时 `morph.morphTo(next, "snappy")`，卸载时 `morph.destroy()`。
- 能用位移和透明度解决就避免逐帧改布局。重效果检查低端设备和离屏开销。减弱动态时取消大位移、视差、弹簧与自动循环，直接显示终态。动效失败时内容和操作仍可用。
- 试首帧、中间帧、结束帧和中途反向。分别用触摸和键盘确认焦点、命中区、滚动和最终数据，检查慢加载与减弱动态模式。
