import { describe, it, expect, vi, afterEach } from 'vitest';
import { getAllTools } from '@/config/tools';
import { createHandoff } from '@/components/tools/FileHandoff';
import { findTools, popularIds, suggestTools } from '@/lib/workbench';

const files = (n: number, name = 'file.pdf') => Array.from({ length: n }, () => ({ name, size: 100 }));
const tools = getAllTools();

describe('Fluentic PDF workbench', () => {
  it('only offers tools that can take the full batch', () => {
    expect(suggestTools(files(1))).toContain('split-pdf');
    expect(suggestTools(files(1))).not.toContain('merge-pdf');
    expect(suggestTools(files(2))).toEqual(['merge-pdf', 'compress-pdf']);
    expect(suggestTools(files(10))).toContain('compress-pdf');
    expect(suggestTools(files(11))).toEqual(['merge-pdf']);
    expect(suggestTools(files(100))).toEqual(['merge-pdf']);
    expect(suggestTools(files(101))).toEqual([]);
  });

  it('accepts mixed image formats but rejects empty, unsupported and mixed document batches', () => {
    expect(suggestTools([...files(1, 'photo.JPEG'), ...files(2, '图.png')])).toEqual(['image-to-pdf']);
    expect(suggestTools([...files(1), ...files(1, 'photo.jpg')])).toEqual([]);
    expect(suggestTools(files(1, 'report.pdf.exe'))).toEqual([]);
    expect(suggestTools([{ name: 'empty.pdf', size: 0 }])).toEqual([]);
    expect(suggestTools([])).toEqual([]);
  });

  it('links only to enabled tools', () => {
    const ids = [...popularIds, ...suggestTools(files(1)), ...suggestTools(files(2)), ...suggestTools(files(2, 'a.png'))];
    for (const id of ids) expect(tools.some(tool => tool.id === id)).toBe(true);
  });

  it('ranks phrases above incidental matches and respects conversion direction', () => {
    for (const [query, id] of [['太大了', 'compress-pdf'], ['转图片', 'pdf-to-jpg'], ['ＰＤＦ 转 Word', 'pdf-to-docx'],
      ['Word 转 PDF', 'word-to-pdf'], ['reduce size', 'compress-pdf'], ['图片转PDF', 'image-to-pdf']]) {
      expect(findTools(tools, {}, query)[0]?.id).toBe(id);
    }
    expect(findTools(tools, {}, 'impossible-tool-946')).toHaveLength(0);
  });
});

describe('single-use handoff', () => {
  afterEach(() => { vi.useRealTimers(); });
  const path = '/zh/tools/merge-pdf';
  const batch = [new File(['a'], 'first.pdf'), new File(['b'], 'second.pdf')];
  it('delivers the same File objects once and in order, only to the intended path', () => {
    const handoff = createHandoff();
    handoff.send(path, batch);
    expect(handoff.take('/en/tools/merge-pdf')).toBeUndefined();
    handoff.visit(path + '/');
    expect(handoff.take(path + '/')).toBe(batch);
    expect(handoff.take(path)).toBeUndefined();
  });
  it('clears abandoned selections on navigation or timeout', () => {
    vi.useFakeTimers();
    const handoff = createHandoff();
    handoff.send(path, batch);
    handoff.visit('/zh/about');
    expect(handoff.take(path)).toBeUndefined();
    handoff.send(path, batch);
    vi.advanceTimersByTime(90_000);
    expect(handoff.take(path)).toBeUndefined();
  });
});
