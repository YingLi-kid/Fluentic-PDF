'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ArrowDownToLine, ArrowUpRight, ChevronLeft, ChevronRight, FilePenLine,
  Files, FileText, Github, Image as ImageIcon, Images, LoaderCircle, Minimize2,
  PenTool, Scissors, Search, ShieldCheck, Star, Upload, X,
} from 'lucide-react';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { RecentFilesDropdown } from '@/components/common/RecentFilesDropdown';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useFileHandoff } from '@/components/tools/FileHandoff';
import { useFavorites } from '@/hooks/useFavorites';
import { getAllTools } from '@/config/tools';
import { getToolIcon } from '@/config/icons';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/lib/i18n/config';
import { withBasePath } from '@/lib/utils/path';
import { accepted, findTools, popularIds, suggestTools, type Titles } from '@/lib/workbench';
import styles from './workbench.module.css';

const tools = getAllTools();
const icons = [Files, Scissors, Minimize2, FileText, Images, ImageIcon, FilePenLine, PenTool];
const summaries = {
  zh: ['将多份文件合成一份', '按页码或范围拆分', '减小文件体积', '转换为可编辑的 DOCX', '将照片整理成文档', '将每页导出为图片', '添加文字、图片与批注', '在文档中添加手写签名'],
  'zh-TW': ['將多份文件合成一份', '按頁碼或範圍分割', '減小檔案大小', '轉換為可編輯的 DOCX', '將相片整理成文件', '將每頁匯出為圖片', '加入文字、圖片與註解', '在文件中加入手寫簽名'],
  en: ['Combine multiple documents', 'Split by page or range', 'Reduce file size', 'Create an editable DOCX', 'Turn photos into a document', 'Save each page as an image', 'Add text, images and notes', 'Place a handwritten signature'],
};
export default function HomePageClient({ locale, localizedToolContent: titles }: {
  locale: Locale;
  localizedToolContent: Titles;
}) {
  const t = useTranslations();
  const w = useTranslations('workbench');
  const router = useRouter();
  const [pending, navigate] = useTransition();
  const { isFavorite, toggleFavorite } = useFavorites();
  const transfer = useFileHandoff();
  const input = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'popular' | 'favorites' | 'all'>('popular');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(8);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState(false);
  const selected = files.length > 0;
  const searching = !!query.trim();
  const suggestions = suggestTools(files);
  const preferred = selected ? suggestions : popularIds;
  const filtered = searching ? findTools(tools, titles, query)
    : selected || tab === 'popular'
      ? tools.filter(tool => preferred.includes(tool.id))
        .sort((a, b) => preferred.indexOf(a.id) - preferred.indexOf(b.id))
      : tab === 'favorites' ? tools.filter(tool => isFavorite(tool.id)) : tools;
  const pages = Math.ceil(filtered.length / pageSize);
  const index = Math.max(0, Math.min(page, pages - 1));
  const cards = filtered.slice(index * pageSize, (index + 1) * pageSize);
  const labels = { popular: t('home.categories.popular'), favorites: w('favorites'), all: t('toolsPage.allTools') };

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 960px)');
    const update = () => {
      setPageSize(mobile.matches ? 4 : 8);
      setPage(0);
    };
    update();
    mobile.addEventListener('change', update);
    return () => mobile.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (selected || event.isComposing) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [selected]);

  function choose(list: FileList | null) {
    if (!list?.length || pending) return;
    const batch = Array.from(list);
    const valid = suggestTools(batch).length > 0;
    setError(!valid);
    setFiles(valid ? batch : []);
    setPage(0);
    setQuery('');
  }

  function openWithFiles(path: string) {
    if (pending || !transfer) return;
    transfer.send(withBasePath(path), files);
    navigate(() => router.push(path));
  }

  return (
    <div className={styles.root}
      onDragOver={event => {
        if (event.dataTransfer.types.includes('Files')) {
          event.preventDefault();
          setDragging(true);
        }
      }}
      onDragLeave={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={event => {
        event.preventDefault();
        setDragging(false);
        choose(event.dataTransfer.files);
      }}>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link className={styles.brand} href={`/${locale}`} aria-label={siteConfig.name}>
            <span className={styles.logo} style={{ backgroundImage: `url(${withBasePath(siteConfig.icon)})` }} />Fluentic <span>PDF</span>
          </Link>
          <nav>
            <Link href={`/${locale}`} aria-current="page">{t('common.navigation.home')}</Link>
            <Link href={`/${locale}/tools`} prefetch={false}>{t('toolsPage.allTools')}</Link>
            <Link href={`/${locale}/workflow`} prefetch={false}>{t('common.navigation.workflow')}</Link>
          </nav>
          <div className={styles.actions}>
            <RecentFilesDropdown locale={locale} translations={{
              title: t('common.recentFiles.title'), empty: t('common.recentFiles.empty'),
              clearAll: t('common.recentFiles.clearAll'), processedWith: t('common.recentFiles.processedWith'),
            }} />
            <ThemeToggle />
            <LanguageSelector currentLocale={locale} />
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={19}/><span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className={styles.main} tabIndex={-1}>
        <section className={styles.hero} data-over={dragging}>
          <div className={styles.heroCopy}>
            <h1><b>PDF</b> {w('title')}</h1>
            {selected ? (
              <p className={styles.selection} role="status">
                {w('selected')} · {files.length} &nbsp; {files[0].name}{files.length > 1 ? ' …' : ''}
              </p>
            ) : error ? <p role="alert">{w('invalid')}</p> : <p>{w('intro')}</p>}
            <div className={styles.files}>
              <input ref={picker} type="file" multiple hidden accept={accepted} onChange={event => {
                choose(event.currentTarget.files);
                event.currentTarget.value = '';
              }}/>
              <button className={styles.primary} onClick={() => picker.current?.click()} disabled={pending}>
                {pending ? <LoaderCircle className="animate-spin" size={19}/> : <Upload size={19}/>}
                {w('pick')}
              </button>
              {selected ? (
                <button className={styles.clear} onClick={() => { setFiles([]); setPage(0); }} disabled={pending}>
                  <X size={16}/>{t('common.buttons.clear')}
                </button>
              ) : <span dir="ltr">PDF · JPG · PNG · WebP</span>}
            </div>
          </div>
          <div className={styles.art} aria-hidden="true"/>
        </section>

        <section className={styles.tools} aria-label={t('common.navigation.tools')}>
          <div className={styles.controls}>
            {selected ? <h2>{w('matches')}</h2> : (
              <>
                <div className={styles.tabs}>
                  {(['popular', 'favorites', 'all'] as const).map(key => (
                    <button key={key} aria-pressed={!searching && tab === key}
                      onClick={() => { setTab(key); setQuery(''); setPage(0); }}>
                      {key === 'favorites' && <Star size={16} />}
                      {labels[key]}
                      {key === 'all' && <small>{tools.length}</small>}
                    </button>
                  ))}
                </div>
                <div className={styles.search} role="search">
                  <Search size={18} />
                  <input ref={input} type="text" aria-label={w('search')} value={query}
                    placeholder={w('search')}
                    onChange={event => { setPage(0); setQuery(event.target.value); }}
                    onKeyDown={event => {
                      if (event.nativeEvent.isComposing) return;
                      if (event.key === 'Escape') { setQuery(''); setPage(0); }
                      if (event.key === 'Enter' && searching && cards[0]) router.push(`/${locale}/tools/${cards[0].slug}`);
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        document.querySelector<HTMLElement>('[data-workbench-tool]')?.focus();
                      }
                    }} />
                  {query ? <button aria-label={t('common.buttons.clear')} onClick={() => {
                    setQuery(''); setPage(0); input.current?.focus();
                  }}><X size={16} /></button> : <kbd>Ctrl K</kbd>}
                </div>
              </>
            )}
          </div>
          <div className={styles.grid} aria-busy={pending}>
            {cards.map(tool => {
              const path = `/${locale}/tools/${tool.slug}`;
              const order = popularIds.indexOf(tool.id);
              const Icon = icons[order] || getToolIcon(tool.icon);
              const heading = titles[tool.id]?.title || tool.id;
              const description = summaries[locale as keyof typeof summaries]?.[order] || titles[tool.id]?.description;
              const favorite = isFavorite(tool.id);
              const content = <>
                <span className={styles.tile} data-tone={order < 0 ? tools.indexOf(tool) % 8 : order}><Icon size={24}/></span>
                <span className={styles.caption}>
                  <strong>{heading}</strong>
                  <span>{description}</span>
                </span>
              </>;
              return (
                <article key={tool.id} className={styles.card}>
                  {selected ? <button data-workbench-tool className={styles.open} title={heading}
                    disabled={pending} onClick={() => openWithFiles(path)}>{content}<ArrowUpRight size={18}/></button>
                    : <Link data-workbench-tool className={styles.open} title={heading} href={path} prefetch={false}>{content}</Link>}
                  {!selected && <button className={styles.star} aria-pressed={favorite}
                    aria-label={`${favorite ? w('unstar') : w('star')} · ${heading}`}
                    title={favorite ? w('unstar') : w('star')} onClick={() => toggleFavorite(tool.id)}>
                    <Star size={17} fill={favorite ? 'currentColor' : 'none'}/>
                  </button>}
                </article>
              );
            })}
            {cards.length === 0 && (
              <div className={styles.empty} role="status">
                {searching ? <Search size={26}/> : <Star size={26}/>}
                {searching ? t('common.search.noResults') : w('empty')}
              </div>
            )}
          </div>
          {pages > 1 && <div className={styles.pager}>
            <button disabled={!index} aria-label={t('common.buttons.previous')} onClick={() => setPage(index - 1)}><ChevronLeft size={18}/></button>
            <span aria-live="polite">{index + 1} / {pages}</span>
            <button disabled={index === pages - 1} aria-label={t('common.buttons.next')} onClick={() => setPage(index + 1)}><ChevronRight size={18}/></button>
          </div>}
        </section>
      </main>
      <footer className={styles.footer}>
        <Link prefetch={false} href={`/${locale}/privacy/`}><ShieldCheck size={16}/>{w('local')}</Link>
        <span>Fluentic PDF · <a href={siteConfig.links.upstream}>PDFCraft</a> · <a href={siteConfig.links.license}>AGPL-3.0</a></span>
        <a href={siteConfig.links.download}><ArrowDownToLine size={15}/>{w('source')}</a>
        <a href={`${siteConfig.links.github}/issues`}>{w('feedback')}</a>
        <Link prefetch={false} href={`/${locale}/about`}>{t('common.navigation.about')}</Link>
        <Link prefetch={false} href={`/${locale}/faq`}>{t('common.navigation.faq')}</Link>
      </footer>
    </div>
  );
}
