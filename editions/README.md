# THE BEST MAN · 2026 年四月一日特刊

[世界最优秀男人奖 · 第三方预览](https://raw.githack.com/zhoukaigo/thebestman/preview-2026/thebestman.html) · [2022 年原站](https://thebestman.top/)

[下载单文件 thebestman.html](https://github.com/zhoukaigo/thebestman/raw/refs/heads/preview-2026/thebestman.html) 后可用浏览器离线体验。图片、字体、脚本都已经内嵌。表格中的在线链接通过 raw.githack.com 读取公开的 preview-2026 分支，可能会出现确认页。单文件是本次快照，修改源码后不会自动更新。

本目录为独立静态站点。原仓库根目录的首页、证书、二维码与 CNAME 保持原样。五个版本使用同一站点内的 URL 片段，链接可以直接打开，也支持浏览器返回。右上角可切换版本、收藏当前版本或复制链接。

| 体验 | 玩法 |
| --- | --- |
| [世界最优秀男人奖](https://raw.githack.com/zhoukaigo/thebestman/preview-2026/thebestman.html#award) | 逐幕查看授奖词、下载证书、查看 2022 年原件、申请复核 |
| [环球晚报](https://raw.githack.com/zhoukaigo/thebestman/preview-2026/thebestman.html#press) | 追问四个问题，查看记者的现场速记 |
| [星际计票中心](https://raw.githack.com/zhoukaigo/thebestman/preview-2026/thebestman.html#ballot) | 拖动地球，向三个选区投票、改票或重投，查看不同结局 |
| [连冠保卫战](https://raw.githack.com/zhoukaigo/thebestman/preview-2026/thebestman.html#arcade) | 在 20 秒内接奖杯、躲好人卡，键盘或触摸控制 |
| [春季拍卖会](https://raw.githack.com/zhoukaigo/thebestman/preview-2026/thebestman.html#sale) | 模拟举牌竞拍或放弃，无实际交易 |

## 运行

在包含 index.html 的目录下执行 `python3 -m http.server 8080`，访问 [本地预览](http://localhost:8080/)。代码使用 ES 模块，需要通过 HTTP 或 HTTPS 访问。可独立部署在任意子路径，无构建步骤，无需安装 npm 依赖。

GitHub 分支把静态文件放在 `editions/`。若日后将分支合并到默认分支并启用仓库根目录的 Pages 发布，访问 `/editions/` 即可。移动目录时保持素材和各模块的相对路径。

## 维护和验证

- `app.js` 中的数组顺序决定默认版及版本菜单。把选中的项目移到首位即可切换默认版，保留其他版本的 id 可保持已有直达链接有效。
- `award.js` 管理典礼文案和档案。`core.js` 负责导航、对话框与浏览器本地图片生成。页面切换时会清理上一版的计时器、监听器或动画。
- 逐一打开上表链接，刷新并返回。检查键盘焦点、Esc 关闭、窄屏布局、收藏、复制链接及图片导出。验证星际投票从零票到全票的不同结果。检查游戏暂停、继续、结束及最高分。
- 收藏和游戏最高分保存在浏览器本地。没有第三方统计、远程表单、支付或账户服务。

## 内容和素材

新增情节、对白和场景插图均为愚人节创作。2022 年证书沿用原项目的 certificate2022.png。新增场景图由 AI 生成，人物插画非本人照片。图标、动效与互动逻辑随站点提供。字体文件为 Noto Serif CJK SC、Cormorant Garamond 的子集，许可见 assets 下的 OFL 文本。
