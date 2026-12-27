# 审美炼蛊

[打开对决场](https://hyotan-byte.github.io/HuLuGE.github.io/)

同一只计时器，64 种画法。每次留下更喜欢的一款，看看最后胜出的是像素黄昏、辉光数码管，还是一枚安静的红点。

## 玩法

- 点击卡片或用 ← / → 投票。Z 撤销上一步。「换一组」把两款一起移到本轮末尾。
- 首代单败淘汰，共 6 轮、63 场。随时打开「审美报告」查看六项偏好、色板和可复制的 Codex 提示词。
- 决赛后可以保留冠军，再从本代四强提取配色和字体，用 15 种构图在本地生成新设计。后续每代 16 款、15 场。
- 在「设计图鉴」收藏或试用任意款。放大进入专注模式，时长支持 1 秒到 99 分 59 秒。可下载当前款的独立 HTML，离线使用。
- 点右上角的问号可导入、导出 JSON 存档。存档含历代对决和收藏，不含正在运行的倒计时。

## 偏好怎么算

每款作品有六项人工标注，取值从 −2 到 +2，分别表示明暗、冷暖、信息量、形状、饱和度和年代感。每项只比较分差至少为 2 的对局。比如有 20 场明暗差异明显，你在其中 14 场选了较亮的一款，报告就会显示 14 / 20。各项使用的样本数可能不同。冠军由单场胜负决定，报告描述这次选择的倾向，配对顺序也会影响结果。

首代绘图、后续组合与偏好统计都在浏览器中完成。应用没有账号、追踪脚本、后端或模型 API 请求。打开站点时 GitHub Pages 会像其他网站一样处理 HTTP 请求。进度、偏好和计时器状态保存在当前浏览器的本地存储里，清除网站数据前请先导出存档。

## 本地运行

直接打开 [dist/index.html](./dist/index.html) 即可运行。修改源码后，用 Node.js 20 或更新版本执行以下命令。

```sh
node build.mjs
node --test tests/bracket.cjs
```

构建和赛制测试只用 Node.js 内置模块。浏览器测试需要 Playwright 和 Chromium。

```sh
npm ci
npx playwright install chromium
npm run test:browser
```

浏览器测试默认启动本机临时 HTTP 服务。也可以执行 `node tests/browser.cjs https://hyotan-byte.github.io/HuLuGE.github.io/` 验证线上版本。将 `CHROMIUM` 指向本机 Chromium 可执行文件，可使用现有浏览器。设置 `CAPTURES` 可将测试截图写入指定目录。

## 目录

- `src/paint.js` 定义画布、字体、图形和数字绘制方法。
- `src/01-dusk.js` 至 `src/09-abstract.js` 实现首代 64 款作品。
- `src/10-genetics.js` 负责衍生设计，`src/11-bracket.js` 负责配对、回放和偏好统计。
- `src/order.json` 指定打包顺序。`build.mjs` 内联字体、样式和脚本，输出独立的 `dist/index.html`。
- `assets/` 包含经 Fontsource 分发的拉丁字形 WOFF2 字体及对应许可。独立 HTML 也包含这些许可。中文使用系统字体。

## 发布

GitHub Pages 从 `gh-pages` 分支根目录提供静态网页。发布内容为构建后的 `index.html` 和 `.nojekyll`。源码保存在默认分支。重新发布前请重新运行构建和测试，再把通过测试的文件同步到发布分支。

