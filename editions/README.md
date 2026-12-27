# THE BEST MAN · 消失的七分钟

[世界最优秀男人奖试玩站](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/) · [2022 年原站](https://thebestman.top/)

本目录为独立静态站点。原仓库根目录的首页、证书、二维码与 CNAME 保持原样。两辑共十个版本使用同一站点内的 URL 片段，链接可以直接打开，也支持浏览器返回。右上角可切换版本、收藏当前版本或复制链接。

| 体验 | 玩法 |
| --- | --- |
| [复审听证会](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#review) | 查阅证物，质询三位证人，签署裁决 |
| [直播事故](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#studio) | 接管四路机位，决定七分钟播什么 |
| [凌晨的桌面](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#desk) | 还原旧电脑里那份消失的网页 |
| [周凯自信指数](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#index) | 一场由你掌舵的声誉危机 |
| [登顶计划](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#summit) | 背着奖杯，挑选一条上山的路 |
| [世界最优秀男人奖](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#award) | 逐幕查看授奖词、下载证书、查看 2022 年原件、申请复核 |
| [环球晚报](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#press) | 追问四个问题，查看记者的现场速记 |
| [星际计票中心](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#ballot) | 拖动地球，向三个选区投票、改票或重投，查看不同结局 |
| [连冠保卫战](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#arcade) | 在 20 秒内接奖杯、躲好人卡，键盘或触摸控制 |
| [春季拍卖会](https://thebestman-laureates.ivory-goose-3067.chatgpt.site/#sale) | 模拟举牌竞拍或放弃，无实际交易 |

## 消失的七分钟

第二辑的五个故事围绕四月一日 18:00 至 18:07 展开。到达结局后，点「失落片段」能翻阅已收集的线索。收集过片段后，版本菜单中也会出现「已收集的失落片段」，可以随时回看。点「第六幕」能读到本站的四字暗号。输入另一站的暗号，或单独集齐本站五个片段，都可以看到结尾。两个网站相互独立，不交换数据。收藏、片段与解锁状态均存放在当前浏览器。

「谁改了标题」引自 [2022 年 4 月 8 日的实际提交](https://github.com/zhoukaigo/thebestwoman/commit/0229d09682c434cadd423f5620e6bc6b31761af4)。其余情节、对白、身份和时间线均为虚构。

听证会可质询三名证人、选用三份裁决并在浏览器内导出纪念证书。导播台和指数均为模拟。电脑桌面中的保存和发消息只影响剧情。

## 运行

在包含 index.html 的目录下执行 `python3 -m http.server 8080`，访问 [本地预览](http://localhost:8080/)。代码使用 ES 模块，需要通过 HTTP 或 HTTPS 访问。可独立部署在任意子路径，无构建步骤，无需安装 npm 依赖。

GitHub 分支把静态文件放在 `editions/`，试玩服务的静态输出目录名为 `dist/`。若日后将分支合并到默认分支并启用仓库根目录的 Pages 发布，访问 `/editions/` 即可。移动目录时保持素材和各模块的相对路径。

## 维护和验证

- `app.js` 中的数组顺序决定默认版及版本菜单。每五项为一组，组内调序可调整顺序，第一组的首项为默认版，保留其他版本的 id 可保持已有直达链接有效。
- `epilogue.js` 管理片段与第六幕，第二辑各版本的同名 JS 文件维护剧情，`second.css` 维护样式。`award.js` 管理典礼文案和档案。`core.js` 负责导航、对话框与浏览器本地图片生成。页面切换时会清理上一版的计时器、监听器或动画。
- 逐一打开上表链接，刷新并返回。检查键盘焦点、Esc 关闭、窄屏布局、收藏、复制链接及图片导出。验证星际投票从零票到全票的不同结果。检查游戏暂停、继续、结束及最高分。
- 收藏和游戏最高分保存在浏览器本地。没有第三方统计、远程表单、支付或账户服务。

## 内容和素材

新增情节、对白和场景插图均为愚人节创作。2022 年证书沿用原项目的 certificate2022.png。新增场景图由 AI 生成，人物插画非本人照片。图标、动效与互动逻辑随站点提供。字体文件为 Noto Serif CJK SC、Cormorant Garamond 的子集，许可见 assets 下的 OFL 文本。
