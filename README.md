# LineSieve · 离线清单对比

把两版名单粘贴进浏览器，看看谁是新增的、谁已移除，以及哪些名字出现了多次。所有比较都在本机完成。页面不请求外部资源，也不会把清单发送到服务器。

**[下载 LineSieve（ZIP）](https://github.com/ruiqiyin2-ai/LineSieve/archive/refs/heads/main.zip)** · [反馈问题](https://github.com/ruiqiyin2-ai/LineSieve/issues)

## 第一次使用

1. 解压 ZIP，双击 `index.html`。无需安装软件或启动服务器。
2. 点击「试用示例」，或把两列数据分别粘贴到「原清单」和「新清单」。每行放一项。
3. 点击分类查看结果。「下载 TXT」只保存当前分类。关闭页面前请保存需要的结果。

## 示例

| 原清单 | 新清单 |
| --- | --- |
| 苹果 | 梨 |
| 梨 | 橙子 |
| 梨 | 橙子 |

「新增」显示橙子，「移除」显示苹果，「共有」显示梨。原清单中重复的是梨，新清单中重复的是橙子。

## 比较规则

- 空白行始终跳过。默认去掉每行首尾空格，保留中间的空格。
- 勾选「忽略大小写」后，`ABC` 和 `abc` 视为同一项。
- 每个分类里，同一项只显示一次。共有项采用新清单中的写法和顺序。重复项按第二次出现的顺序列出。
- 比较单位是整行文本。处理表格时请先复制要比较的那一列。

## 开发与反馈

程序和样式都在 `index.html` 里。安装 Node.js 后可在项目目录运行 `node test.cjs` 检查比较逻辑。

提交问题时请附上浏览器版本、虚构的最小输入示例、预期结果和实际结果。请勿上传真实名单或其他个人信息。

## English

LineSieve compares two lists locally in your browser. [Download the ZIP](https://github.com/ruiqiyin2-ai/LineSieve/archive/refs/heads/main.zip), unzip it and open `index.html`. Paste the old list on the left and the new list on the right, one item per line. The five filters show additions, removals, shared entries, duplicates in the old list and duplicates in the new list. Click **下载 TXT** to save the selected group. The interface is in Simplified Chinese.

## License

[MIT](LICENSE) © 2026 ruiqiyin2-ai
