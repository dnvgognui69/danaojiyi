# 双脑星图 · Twin Brain Graph

把 Obsidian 里的笔记排成左右两片星域。单击一颗星，看脉冲沿笔记间的链接传递；双击它，打开对应的笔记。

**[下载 2.0.0 安装包](https://github.com/dnvgognui69/twin-brain-graph/raw/refs/heads/main/twin-brain-graph-2.0.0.zip)** · Obsidian 桌面版 1.8.0 及以上 · 本地运行

![用 1,216 篇虚构笔记生成的星云视图](./preview.png)

*上图由模拟库生成。你的图谱由自己的笔记和链接决定，不需要导入任何示例笔记。*

## 安装

1. 下载上面的安装包并解压。请用 **twin-brain-graph-2.0.0.zip**，而不是 GitHub 的整个仓库压缩包。
2. 将解压得到的 **twin-brain-graph** 文件夹复制到目标笔记库的 `.obsidian/plugins/` 下。若没有 `plugins`，可自行新建。确认文件夹没有多套一层：

   ```text
   .obsidian/plugins/twin-brain-graph/
   ├── main.js
   └── manifest.json
   ```

3. 重启 Obsidian，进入「设置 → 第三方插件」，在确认信任插件后启用「双脑星图 · Twin Brain Graph」。
4. 点击左侧的脑形图标，或在命令面板里搜索「打开双脑图谱」。

从同 ID 的旧版升级时，先关闭插件并备份原目录，再替换上述两个文件，保留自己的 `data.json`。这是独立视图，不替换原生关系图谱，也不要求安装特定主题。

## 探索星图

| 操作 | 效果 |
| --- | --- |
| 星云 / 星座 | 在浓郁星云和清晰线网之间切换 |
| 悬停、单击、双击节点 | 查看标题和关联数、聚焦相邻节点、打开笔记 |
| 单击左右图例 | 聚焦对应星域的分组；再点一次取消。窄窗口自动隐藏图例 |
| 滚轮、拖动、双击空白 | 缩放、移动、回到全图 |
| 星芒 / 电弧 / 星轨 | 分别控制星光、放电和轨道装饰 |
| 共鸣 | 从选中的笔记向外传播脉冲；未选中时从主要节点开始 |
| 视图标题栏轨道图标 | 切回经典双脑。也可在命令面板搜索「切换星图 / 经典双脑」 |

点击星图画布后，可按 **空格** 暂停或播放、**H** 进入沉浸模式、**R** 触发共鸣、**Esc** 返回全图。大库或低功耗设备可以暂停动画。

## 图上的关系从哪来？

- 每个可交互节点对应一篇 Markdown 笔记。优先按文件夹分组，并平衡两侧数量；没有文件夹时，沿链接遍历后分区。左右脑是布局，不是对笔记含义的判断。
- 连线来自 Obsidian 已解析的笔记内部链接。同一对笔记只计一次，不统计自链、附件或未创建的目标。跨脑连接是两端分处不同半球的链接。背景星尘、脑沟和轨道只用于装饰。
- 没有连线时，试着在两篇已存在的笔记间添加 `[[双链]]`。等 Obsidian 索引完成，必要时运行「刷新双脑图谱」。
- 插件只在本机使用文件清单与链接索引，不读取正文、不修改笔记、不向外部服务发送数据。插件设置只保存视图偏好。截图可能显示自己的笔记标题或文件夹名称，公开前请检查。

## English

**Twin Brain Graph** is a local, interactive view for Obsidian Desktop (1.8.0+). Each selectable star is a Markdown note. Pulses travel along resolved internal links; the star field and orbital paths are decorative. The interface is in Chinese.

Download the [installation ZIP](./twin-brain-graph-2.0.0.zip), extract it and copy the `twin-brain-graph` folder into your vault's `.obsidian/plugins/`. Restart Obsidian, enable the plugin under **Community plugins**, then click the brain icon in the ribbon. Click to focus, double-click to open a note, drag to pan and scroll to zoom. Use **Space** to pause, **H** to hide the interface and **R** for a pulse.

No build step or external dependencies are required. The source is in `main.js`; Obsidian supplies the plugin API. This repository contains only the generic plugin, a synthetic screenshot and installation materials.
