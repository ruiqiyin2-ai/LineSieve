# LineSieve

**[在线使用 · Open LineSieve](https://ruiqiyin2-ai.github.io/LineSieve/)**  ·  [离线下载 · Download ZIP](https://github.com/ruiqiyin2-ai/LineSieve/archive/refs/heads/main.zip)  ·  [反馈 · Feedback](https://github.com/ruiqiyin2-ai/LineSieve/issues/new/choose)

Compare two lists, spot duplicates and merge entries in your browser. No installation, dependencies or uploads. [English guide](#english)

## 两版清单，哪些变了？

适合核对两次导出的订单号、报名名单或库存编码。打开网页后点击「试用示例」，也可以从表格中复制一列到 A，另一版粘贴到 B。每行一项。

| 原清单 A | 新清单 B |
| --- | --- |
| 苹果 | 梨 |
| 梨 | 橙子 |
| 梨 | 橙子 |

| 查看 | 示例结果 | 规则 |
| --- | --- | --- |
| 新增 | 橙子 | 只在 B 中出现 |
| 移除 | 苹果 | 只在 A 中出现 |
| 共有 | 梨 | A 和 B 都有，按 B 的顺序和写法 |
| A 重复 | 梨 | 在 A 中出现至少两次 |
| B 重复 | 橙子 | 在 B 中出现至少两次 |
| 合并去重 | 苹果、梨、橙子 | 保留 A 中的不同项，再追加 B 中的新增项 |

- **只想给一列去重？** 将它粘贴到 A，留空 B，选择「合并去重」。
- 点击「交换 A/B」可反向对比。选择分类后可复制结果或下载 UTF-8 TXT 文件。
- 默认去掉首尾空白，保留中间空格。空白行始终跳过。可勾选「忽略大小写」。每个分类中每项只列一次，重复项按第二次出现的顺序列出。
- 工具逐行匹配，不解析 CSV 列或 Excel 文件。如果编码有前导零，请先确保源表格保留了这些零。

## 隐私与离线使用

所有比较均在当前浏览器中完成。应用不上传清单，也不使用分析脚本。需要离线操作时，解压下载的 ZIP 后双击 `index.html` 即可。切换语言不会清空输入，刷新或关闭前请自行保存结果。提交公开反馈时请仅使用虚构数据。

## English

Paste the original list into A and the updated list into B, one entry per line. Use the language switch in the header to change the interface without losing your lists.

- **Added** and **Removed** show entries unique to B and A respectively. **Shared** follows B's spelling and order.
- **A duplicates** and **B duplicates** show repeated entries once, ordered by their second occurrence.
- **Merged** keeps A's first occurrences, then appends new entries from B. Leave B empty to deduplicate A alone.
- Blank lines are skipped. Trimming is on by default. Case matching is optional. Paste a single column from a spreadsheet, as each line is treated as one complete entry.
- Copy or download the selected results before closing. For offline use, unzip the download and open `index.html`. The app does not upload lists. Use fictional examples in public issues.

## Development

The whole app lives in `index.html`. No build step is required. With Node.js 20 or later, run `node test.cjs` to test list comparisons. For interface changes, try the sample, switch languages, swap lists and check the exported result.

[MIT License](LICENSE) © 2026 ruiqiyin2-ai
