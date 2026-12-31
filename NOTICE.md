# Fluentic PDF modification notice

**Version 1.0.1 · Modified on 2026-12-31 by Fluentic contributors**

This web application is a modified version of [PDFCraft](https://github.com/PDFCraftTool/pdfcraft) by the PDFCraft Team and its contributors. Its upstream base is [56cdec89fa4c1ef7caf58af542666019806a1c88](https://github.com/PDFCraftTool/pdfcraft/commit/56cdec89fa4c1ef7caf58af542666019806a1c88). PDFCraft acknowledges [BentoPDF](https://github.com/alam00000/bentopdf) as an inspiration and reference. Fluentic maintains this derivative independently.

## Version 1.0.1

The workbench, tool pages, manifest and metadata now use a versioned icon URL to avoid previously cached branding.

## Version 1.0.0

- A new workbench, original vector artwork, light and dark styling, responsive pagination, local favorites, localized copy, and search shortcuts.
- Local selection of PDF and image files, suggestions that respect batch limits, and a one-use in-memory transfer to the selected tool's uploader. Unclaimed transfers expire after 90 seconds or on another navigation.
- Preserved input order when plain and password-protected PDFs are mixed. A more compact merge view for selected files and invalidation of outdated results after changing order or bookmark options.
- Updated web branding, metadata, source and feedback links. The landing route now respects saved language preferences. The web UI no longer offers the upstream desktop update check.
- Manual triggers for inherited publishing and sync workflows. The dependency lockfile and deployment routing include minor changes from the pre-release web installation.

The [complete corresponding source](https://github.com/YingLi-kid/Fluentic-PDF/archive/refs/tags/v1.0.1.zip) includes the web application, build scripts and configuration. See [README.md](README.md) for build instructions.

The original [GNU Affero General Public License version 3](LICENSE) is retained. The program comes without warranty, to the extent permitted by applicable law. Third-party components retain their own copyright and license notices.
