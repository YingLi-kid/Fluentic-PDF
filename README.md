# Fluentic PDF

[在线使用](https://pdf.fluentic.app/zh/) · [English](https://pdf.fluentic.app/en/) · [下载 v1.0.1 源码](https://github.com/YingLi-kid/Fluentic-PDF/archive/refs/tags/v1.0.1.zip) · [反馈问题](https://github.com/YingLi-kid/Fluentic-PDF/issues) · [AGPL-3.0](LICENSE)

![Fluentic PDF](public/images/fluentic-pdf.png)

Fluentic PDF 是基于 [PDFCraft](https://github.com/PDFCraftTool/pdfcraft/tree/56cdec89fa4c1ef7caf58af542666019806a1c88) 的独立开源衍生版本。原项目由 PDFCraft 团队和贡献者开发。我们保留了原有的 PDF 处理工具、工作流编辑器、上游提交历史和许可，在此基础上重新设计了网页的操作入口。

## 从文件开始

- 把一份 PDF 拖进首页，选择拆分、压缩、转图片、提取页面、删页、签名、裁剪或加密。选择多份 PDF 后可合并，10 份以内还可批量压缩。
- 选择 JPG、PNG 或 WebP 图片，可以直接进入图片转 PDF。一次最多选 100 个文件。图片和 PDF 请分批处理，工作台不会静默丢弃不支持的文件。
- 在首页按 Ctrl + K 或 ⌘ + K 搜索。试试“太大了”“提取图片”或“转图片”。按 Enter 打开首个结果，按 Esc 清空搜索。
- 点击工具旁的星标收藏。首页与工具目录共用收藏记录。桌面和手机均支持分页。

首页只用扩展名、文件数量和大小匹配工具。选择工具后，文件在当前标签页内交给工具原有的格式校验和处理流程。文件内容和名称不会由这一步写入网址或持久存储。刷新页面会清空待交接文件。收藏、主题和界面语言使用浏览器本地存储。反馈区是公开的，请勿附上包含个人信息的文档。

## Development

Fluentic PDF is an independently maintained web fork of PDFCraft. The file-first workspace suggests compatible actions, hands files to the destination once, and lets you search across tools in 15 interface languages. The original tool directory and workflow editor remain available under each locale.

Use Node.js 22 or 24 and npm. The install step prepares local PDF.js workers and WebAssembly assets. The build downloads font resources when needed.

```sh
git clone https://github.com/YingLi-kid/Fluentic-PDF.git
cd Fluentic-PDF
npm ci
npm run dev
```

Open [the Chinese workbench](http://localhost:3000/zh/) or [the English workbench](http://localhost:3000/en/). For a production build and focused tests, run

```sh
npm test -- workbench.test.ts FileUploader.test.tsx /merge.test.ts seo.property.test.ts
npm run build
```

Serve the generated `out/` directory, including WebAssembly chunks, static route files and `_headers`. For Cloudflare Pages use `npm run build` and set the output directory to `out`. Other hosts should apply equivalent cross-origin isolation and MIME headers. The web release does not require the desktop build or a backend.

## Source and changes

- [v1.0.1 source](https://github.com/YingLi-kid/Fluentic-PDF/tree/v1.0.1) · [Modification notice](NOTICE.md) · [Original PDFCraft documentation](https://github.com/PDFCraftTool/pdfcraft/blob/56cdec89fa4c1ef7caf58af542666019806a1c88/README.md)
- The public history starts with PDFCraft's original commits. Each release links to a corresponding source archive from the web interface. When distributing a modified build, update the project URLs and release reference in `src/config/site.ts` to point to your corresponding source.
- For bug reports please include the browser, tool, steps, and a synthetic example. GitHub issues are public. Keep personal documents and credentials out of reports.

## License and credits

Copyright © PDFCraft Team and contributors. Web workbench changes © 2026 Fluentic contributors.

This derivative is distributed under the [GNU Affero General Public License, version 3](LICENSE), without warranty. Existing third-party licenses and notices remain applicable. See the [upstream repository](https://github.com/PDFCraftTool/pdfcraft) for the original project.

PDFCraft credits [BentoPDF](https://github.com/alam00000/bentopdf) as an inspiration and reference for its browser-based PDF processing. We thank the maintainers and contributors of both projects.
