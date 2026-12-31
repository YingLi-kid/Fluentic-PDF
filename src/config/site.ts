/**
 * Site configuration
 */
export const sourceRepository = 'https://github.com/YingLi-kid/Fluentic-PDF';
export const release = 'v1.0.1';

export const siteConfig = {
  name: 'Fluentic PDF',
  description: 'Professional PDF Tools - Free, Private & Browser-Based. Merge, split, compress, convert, and edit PDF files online without uploading to servers.',
  url: 'https://pdf.fluentic.app',
  // SVGs have a one-year immutable cache policy. Bump this key when the mark changes.
  icon: '/favicon.svg?v=fluentic-1',
  ogImage: '/images/fluentic-pdf.png',
  links: {
    github: sourceRepository,
    source: `${sourceRepository}/tree/${release}`,
    download: `${sourceRepository}/archive/refs/tags/${release}.zip`,
    license: `${sourceRepository}/blob/${release}/LICENSE`,
    upstream: 'https://github.com/PDFCraftTool/pdfcraft',
  },
  creator: 'Fluentic and PDFCraft contributors',
  keywords: [
    'PDF tools',
    'PDF editor',
    'merge PDF',
    'split PDF',
    'compress PDF',
    'convert PDF',
    'free PDF tools',
    'online PDF editor',
    'browser-based PDF',
    'private PDF processing',
  ],
  // SEO-related settings
  seo: {
    titleTemplate: '%s | Fluentic PDF',
    defaultTitle: 'Fluentic PDF - Professional PDF Tools',
    locale: 'en_US',
  },
};

/**
 * Navigation configuration
 */
export const navConfig = {
  mainNav: [
    { title: 'Home', href: '/' },
    { title: 'Tools', href: '/tools' },
    { title: 'About', href: '/about' },
    { title: 'FAQ', href: '/faq' },
  ],
  footerNav: [
    { title: 'Privacy', href: '/privacy' },
    { title: 'Contact', href: '/contact' },
  ],
};
