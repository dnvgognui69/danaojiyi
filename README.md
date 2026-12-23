# 双脑星图 2.3.0 · Twin Brain Graph

在 Obsidian 桌面版中将笔记和内部链接排列成两片可旋转的立体星域。本插件在本地运行，不读取笔记正文，不上传笔记，不替换原生关系图谱。

**[下载 2.3.0 安装包 · Download ZIP](https://github.com/dnvgognui69/danaojiyi/raw/refs/heads/main/twin-brain-graph-2.3.0.zip)** · [版本记录 · Releases](https://github.com/dnvgognui69/danaojiyi/releases) · Obsidian Desktop 1.8.0+

[![双脑星图概念短片：两片星域在旋转中交汇 · Twin Brain Graph concept trailer](./twin-brain-graph.webp)](https://github.com/dnvgognui69/danaojiyi/raw/refs/heads/main/twin-brain-graph.mp4)

**[下载宣传片 · 8 秒 / 1080p MP4](https://github.com/dnvgognui69/danaojiyi/raw/refs/heads/main/twin-brain-graph.mp4)** · 概念动画，插件实际界面见下图。

![双脑星图 2.3.0：可调自转速度的 3D 星空与自动共鸣](./preview.png)

*上图使用 1,280 篇虚构笔记演示 0.75× 自转。安装后会使用你自己的笔记和链接，不需要导入演示数据。*

**本次更新**：3D 视图新增八档自转速度。点击底部「自转」右侧的倍速即可切换。默认 1× 沿用原速，调速不改变星光和共鸣节奏，各库单独记忆。

## 安装或升级

请下载并解压 `twin-brain-graph-2.3.0.zip`（不是 Source code 或旧版本 ZIP），把其中的 `twin-brain-graph` 文件夹放在目标库的 `.obsidian/plugins/` 里面。路径应为：

- `.obsidian/plugins/twin-brain-graph/main.js`
- `.obsidian/plugins/twin-brain-graph/manifest.json`

重新加载 Obsidian 桌面版（1.8.0 及以上），在「设置 → 第三方插件」启用「双脑星图 · Twin Brain Graph」。点击侧边栏脑形图标，或在命令面板执行「打开双脑图谱」。

从旧版通用插件升级时，请先关闭插件并备份旧版，再替换上述两个文件，保留自己的 data.json。若之前切到经典双脑，可以用命令「切换星图 / 经典双脑」返回星图。请勿把通用版文件覆盖到其他 ID 的定制插件目录。

## 星光与自动共鸣

- 在 3D、星云、星座视图中，星星分别以不同的速度呼吸、闪耀。点「星芒」可关闭背景闪烁。
- 「共鸣」或 R 立即触发一轮；旁边的「自动」或 B 开关定时共鸣，亮起时表示已开启。默认每 6 秒，可选择 4、6、8、12 秒。插件记住开关和间隔。
- 自动共鸣优先从锁定的节点发出；没有锁定时在两侧轮流选起点，不会打断旋转和分组。脉冲沿实际链接扩散，不会凭空补线。手动共鸣后重新计时。
- 暂停或切到后台时自动共鸣也暂停，恢复时不补发。若只想关掉旋转，点「自转」，星空和共鸣不受影响。

## 3D 模式

- **自转速度**：点击底部「自转」右侧的倍速，可选 0.25×、0.5×、0.75×、1×、1.25×、1.5×、2× 和 3×。1× 沿用原速，约 58 秒一圈；0.5× 约两分钟，2× 约半分钟。将鼠标停在倍速上可查看估计用时。
- 修改倍速不改变拖动、星光或共鸣。暂停或关闭自转时也可预设速度，不会自动开始播放。下次打开时保留选择。

- **拖动**左右旋转、上下俯仰，**滚轮**缩放，**Shift + 拖动**平移。松开后约 2 秒自动续转。
- 点击底部「自转」或按 **A**，可以固定角度，星光和脉冲继续流动。按**空格**暂停或恢复全部动画。启用系统减弱动态效果时，默认暂停，可手动播放。
- 悬停查看标题；单击锁定节点并暂时停转；双击打开笔记；点击空白解锁。双击空白或按 **Esc** 复位。
- 点击「共鸣」或按 **R**，脉冲会沿笔记的真实链接扩散。按 **H** 隐藏或恢复界面。快捷键需先聚焦画布。
- 在右上角选择「星云」或「星座」回到平面图谱。投影、视图切换不会移动或修改任何笔记。

## 数据与外观

每颗可交互的星对应一篇 Markdown 笔记，关联来自 Obsidian 解析的内部链接并按笔记对去重。颜色和分区来自文件夹与布局；脑沟、背景星尘和轨道是装饰。为避免强光遮挡节点，密集图只淡显或抽取部分背景连线，统计和单击聚焦仍使用完整关联。截图可能显示笔记标题或目录名，公开前请检查。

## English

[Download 2.3.0](https://github.com/dnvgognui69/danaojiyi/raw/refs/heads/main/twin-brain-graph-2.3.0.zip). The preview uses synthetic notes. Extract the ZIP into your vault's `.obsidian/plugins/` folder and enable Twin Brain Graph in Obsidian Desktop (1.8.0+). The interface is in Chinese. Drag to rotate, Shift + drag to pan, scroll to zoom. Click a star to focus and double-click to open the note. Click the canvas first, then press A to toggle rotation, Space to pause, R to pulse, H for immersive mode or Esc to reset. Works offline without a build step.

In 3D, choose a speed next to 自转 (0.25× to 3×). The default is 1×. This selection persists across sessions and does not affect manual dragging, star animation or resonance.

Press B to toggle automatic resonance. Pick 4, 6, 8 or 12 seconds in the bottom toolbar. R emits a single pulse and restarts the countdown.
