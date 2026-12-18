# 旋光魔方 · Prism Cube — 官网

一个干净的 3D 魔方练习工具的官方网站与下载页。

- 官网（中文）：<https://retrue609.github.io/prism-cube/>
- 官网（English）：<https://retrue609.github.io/prism-cube/en/>
- 安装包：`downloads/prism-cube-1.0.0.apk`
- 隐私声明：`privacy.html`
- 反馈：<https://github.com/retrue609/prism-cube/issues>

本仓库只包含官网静态页与安装包，不包含应用源码。

## 关于

旋光魔方是一款**无广告、无内购、无账号、无联网权限**的 3D 魔方练习工具。支持 2×2 / 3×3 / 4×4 / 10×10、打乱、计时、步数、每阶最佳成绩、10×10 逐层微调、档案与成就、液态玻璃（可开关）、三套反馈风格（清脆 / 温润 / 机械）、手感设置、深/浅主题、画面调节、音效与震动。图标为黑白色玻璃魔方。

应用完全离线运行；安装包在 `downloads/`，SHA-256 同步写在 `downloads/SHA256SUMS.txt` 与首页。

## 站点怎么来的

- 纯静态 HTML / CSS / JS，无构建步骤。
- 不加载任何外部脚本、字体、统计或 CDN；主题偏好只存浏览器本地。
- 字体：Space Grotesk（SIL OFL 1.1，`assets/licenses/SpaceGrotesk-OFL.txt`）。
- 应用内包含 Three.js r170（MIT，`assets/licenses/three-LICENSE.txt`）。
- 图标与截图来自旋光魔方应用本身。

## 本地预览

```bash
python3 -m http.server 8000 --directory .
# http://127.0.0.1:8000/
```

## 发布 / 更新

1. 将本目录内容推送到 GitHub 仓库的默认分支（建议仓库名 `prism-cube`）。
2. 仓库 **Settings → Pages**：Source 选 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`。
3. 等 Pages 构建完成，访问 `https://<用户名>.github.io/<仓库名>/`。

更新安装包时：

- 替换 `downloads/` 中的 APK；
- 更新 `downloads/SHA256SUMS.txt`；
- 更新首页的 `#sha256`、规格区、下载链接；
- 更新 `privacy.html` 的版本与日期（如适用）。

## 许可

站点与图片为作者所有；第三方组件的许可见 `assets/licenses/` 与隐私声明。
