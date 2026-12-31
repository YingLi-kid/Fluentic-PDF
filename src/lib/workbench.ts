// Fluentic PDF, 2026-12-31. Suggested tools all use the shared FileUploader.
import type { Tool } from '@/types/tool';

export const popularIds = [
  'merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-docx',
  'image-to-pdf', 'pdf-to-jpg', 'edit-pdf', 'sign-pdf',
];

export const accepted = '.pdf,.jpeg,.jpg,.png,.webp';

export function suggestTools(files: readonly Pick<File, 'name' | 'size'>[]): string[] {
  if (!files.length || files.length > 100 || files.some(file => !file.size)) return [];
  if (files.every(file => /\.(jpe?g|png|webp)$/i.test(file.name))) return ['image-to-pdf'];
  if (!files.every(file => /\.pdf$/i.test(file.name))) return [];
  if (files.length > 10) return ['merge-pdf'];
  if (files.length > 1) return ['merge-pdf', 'compress-pdf'];
  return ['split-pdf', 'compress-pdf', 'pdf-to-jpg', 'extract-pages',
    'delete-pages', 'sign-pdf', 'crop-pdf', 'encrypt-pdf'];
}

const shortcuts: Record<string, string[]> = {
  'merge-pdf': ['拼接', '合起来', '合成一个', '合并', '合併', 'join', 'combine'],
  'split-pdf': ['拆开', '分开', '切分', '分割', 'separate'],
  'compress-pdf': ['太大', '太大了', '文件太大', '文件太大了', '缩小', '变小', '瘦身', '减小体积', '压缩', '壓縮', 'shrink', 'reduce size'],
  'pdf-to-docx': ['pdf转word', '转word', 'pdf to word', 'pdf2word'],
  'word-to-pdf': ['word转pdf', 'docx转pdf', 'doc转pdf', 'docx to pdf'],
  'image-to-pdf': ['图片转pdf', '照片转pdf', '图片合并', '图片转文档', '圖片轉pdf', 'photos to pdf'],
  'pdf-to-jpg': ['转图片', '转照片', 'pdf转图片', 'pdf转jpg', 'pdf to image', 'pdf to jpeg'],
  'extract-images': ['提取图片', '导出原图', 'extract photos'],
  'ocr-pdf': ['识别文字', '扫描件', '提取文字', '文字识别', 'scan text'],
  'sign-pdf': ['手写签名', '签字', '簽名', 'autograph'],
  'delete-pages': ['删页', '删除页面', 'remove pages'],
  'add-watermark': ['加水印', '打水印'],
  'encrypt-pdf': ['设置密码', '加密码', '加密', 'password protect'],
};

function normalize(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/[\s_\-·]+/g, '');
}

export type Titles = Record<string, { title: string; description: string }>;

export function findTools(tools: Tool[], titles: Titles, input: string): Tool[] {
  const query = normalize(input);
  if (!query) return tools;
  return tools.map(tool => {
    const info = titles[tool.id];
    const keys = [info?.title || '', tool.id, ...(shortcuts[tool.id] || [])].map(normalize);
    const score = keys.includes(query) ? 4
      : keys.some(key => key.startsWith(query)) ? 3
      : keys.some(key => key.includes(query)) ? 2
      : normalize(info?.description || '').includes(query) ? 1 : 0;
    return { tool, score };
  }).filter(item => item.score).sort((a, b) => b.score - a.score).map(item => item.tool);
}
