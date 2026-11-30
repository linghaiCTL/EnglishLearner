# 听歌学英语手帐 · Weekly Song Journal

一个专为朋友打造的「手帐风」英文歌学习网站：支持**手机 / 平板 / PC 三端自适应**，纯静态零构建，国内可秒开。

## 快速开始

1. **放入 MP3 音频**：将你的 Taylor Swift《Welcome to New York》MP3 文件放进 `audio/` 文件夹，重命名为：
   `audio/01-welcome-to-new-york.mp3`
2. **本地打开预览**：
   - 直接双击 `index.html` 即可打开浏览；
   - 或在终端运行 `python3 -m http.server 8080`，浏览器访问 `http://localhost:8080`。
   - 即使还没放入 MP3，页面里也支持直接点 **「加载本地 MP3」** 临时选取音频，或点 **「无音频演示同步」** 预览歌词高亮效果。

## 校准时间戳（如果 MP3 版本前奏长短不同）

本手帐已按标准 3:32 版本预设了初始时间轴。如果你的 MP3（例如 *Taylor's Version* 或其他剪辑版）差 1–2 秒：
- 打开 `sync-tool.html`（或在主界面播放器底部点 **「🛠 打轴小工具」**）；
- 放着歌，每到新的一句按一下键盘 `S` 键；
- 点 **「💾 下载更新后的歌曲 JS 文件」**，覆盖 `songs/vol-01-welcome-to-new-york.js` 即可永久生效！

## 每周新增一首歌（只需 3 步）

1. 把新歌 MP3 放进 `audio/`（如 `audio/02-lover.mp3`）。
2. 复制 `songs/_template.js` 改名为 `songs/vol-02-lover.js`，填入总述与逐句精讲（也可以直接把歌名发给 AI 帮你生成整份文件）。
3. 在 `index.html` 底部新增一行 `<script src="./songs/vol-02-lover.js"></script>`（同时可加到 `sync-tool.html` 底部以便打轴）。

## 推荐国内直连免费部署方式

因为本项目是纯静态网页（无需 Node.js 编译，也无任何国外 CDN 依赖），直接上传整个文件夹即可上线：
1. **腾讯云 EdgeOne Pages**（推荐）：支持连接 GitHub 仓库或直接拖入文件夹发布，自带国内加速，打开极快。
2. **阿里云 ESA Pages**：同样提供静态网页托管与国内节点加速。
3. **Cloudflare Pages**（搭配自己的自定义域名）：免费不限流量，适合长期存放每周更新的 MP3。
