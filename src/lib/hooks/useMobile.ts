'use client';

import { useEffect, useState } from 'react';
import { useUiStore } from '@/stores/uiStore';

const MOBILE_QUERY = '(max-width: 767px)';

export function useMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);
  const setSidebar = useUiStore((state) => state.setSidebar);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);

    const sync = () => {
      const mobile = mediaQuery.matches;
      setIsMobile(mobile);
      if (mobile) {
        setSidebar(false);
      }
    };

    sync();
    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, [setSidebar]);

  return isMobile;
}
