import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type PageKey = 'home' | 'services' | 'dentists' | 'clinic-info' | 'ai-receptionist';

type RouterContextType = {
  page: PageKey;
  navigate: (page: PageKey) => void;
};

const RouterContext = createContext<RouterContextType | undefined>(undefined);

function getPageFromHash(): PageKey {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  const valid: PageKey[] = ['home', 'services', 'dentists', 'clinic-info', 'ai-receptionist'];
  return (valid.includes(hash as PageKey) ? hash : 'home') as PageKey;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageKey>(() => getPageFromHash());

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: PageKey) => {
    window.location.hash = `/${next}`;
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return <RouterContext.Provider value={{ page, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}
