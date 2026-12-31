'use client';

import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { withBasePath } from '@/lib/utils/path';

// A one-use, tab-local transfer. No file bytes or names in URLs, cookies or persistent storage.
export function createHandoff() {
  let pending: { path: string; files: File[] } | undefined;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const canonical = (path: string) => path.replace(/\/$/, '');
  const clear = () => {
    clearTimeout(timeout);
    pending = undefined;
  };
  return {
    clear,
    send(path: string, files: File[]) {
      clear();
      pending = { path: canonical(path), files };
      timeout = setTimeout(clear, 90_000);
    },
    visit(path: string) {
      if (pending && pending.path !== canonical(path)) clear();
    },
    take(path: string) {
      if (!pending || pending.path !== canonical(path)) return;
      const { files } = pending;
      clear();
      return files;
    },
  };
}

const FileHandoff = createContext<ReturnType<typeof createHandoff> | null>(null);
export const useFileHandoff = () => useContext(FileHandoff);

export function FileHandoffProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const transfer = useRef<ReturnType<typeof createHandoff> | null>(null);
  if (!transfer.current) transfer.current = createHandoff();
  useEffect(() => { transfer.current?.visit(withBasePath(pathname)); }, [pathname]);
  useEffect(() => {
    const handoff = transfer.current;
    return () => handoff?.clear();
  }, []);
  return <FileHandoff.Provider value={transfer.current}>{children}</FileHandoff.Provider>;
}
