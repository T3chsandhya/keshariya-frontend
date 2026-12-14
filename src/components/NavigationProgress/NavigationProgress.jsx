'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  Suspense,
} from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import styles from './NavigationProgress.module.css';

const NavigationProgressContext = createContext({
  startNavigation: () => {},
});

export function useNavigationProgress() {
  return useContext(NavigationProgressContext);
}

function isInternalHref(href) {
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:'))
    return false;
  try {
    const url = new URL(href, window.location.origin);
    return url.origin === window.location.origin;
  } catch {
    return false;
  }
}

function NavigationProgressInner({ children }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? '';
  const [active, setActive] = useState(false);

  const startNavigation = useCallback(() => setActive(true), []);

  useEffect(() => {
    setActive(false);
  }, [pathname, search]);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;

      const anchor = e.target.closest('a[href]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (!isInternalHref(href)) return;
        const url = new URL(href, window.location.origin);
        const same =
          url.pathname === pathname &&
          url.search.replace(/^\?/, '') === search;
        if (same) return;
        if (anchor.target === '_blank') return;
        startNavigation();
        return;
      }

      const button = e.target.closest('button[data-navigate]');
      if (button) startNavigation();
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [pathname, search, startNavigation]);

  return (
    <NavigationProgressContext.Provider value={{ startNavigation }}>
      {active ? (
        <div className={styles.bar} role="progressbar" aria-label="Loading page" aria-busy="true" />
      ) : null}
      {children}
    </NavigationProgressContext.Provider>
  );
}

export default function NavigationProgressProvider({ children }) {
  return (
    <Suspense fallback={children}>
      <NavigationProgressInner>{children}</NavigationProgressInner>
    </Suspense>
  );
}