import { useEffect, useMemo, useState, type ReactNode } from 'react';

import { ColorSchemeContext, type ColorScheme } from '@/shared/config/color-scheme';

const LOGO_SVG = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6H46C52.6274 6 58 11.3726 58 18V46C58 52.6274 52.6274 58 46 58H18C11.3726 58 6 52.6274 6 46V18C6 11.3726 11.3726 6 18 6Z" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" /><path d="M20 20V44Z" fill="currentColor" /><path d="M20 20V44" stroke-width="3" stroke-linecap="round" stroke="currentColor" /><path d="M20 20C24 20 27 22 29 26C31 30 32 34 32 38C32 42 32 46.5 29 50C25 54 22 55 20 56" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" /><path d="M37 20V44Z" fill="currentColor" /><path d="M37 20V44" stroke-width="3" stroke-linecap="round" stroke="currentColor" /><path d="M35 20H39ZM35 44H39Z" fill="currentColor" /><path d="M35 20H39M35 44H39" stroke-width="3" stroke-linecap="round" stroke="currentColor" /><path d="M50 44H44V50H50V44Z" fill="currentColor" /></svg>`;

function applyFavicon(accentColor: string) {
  const svg = LOGO_SVG.replace(/currentColor/g, accentColor);

  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const favicon = document.querySelector<HTMLLinkElement>('link[rel*="icon"]');

  favicon?.setAttribute('href', url);

  return () => URL.revokeObjectURL(url);
}

interface ColorSchemeProviderProps {
  children: ReactNode;
}

export function ColorSchemeProvider({ children }: ColorSchemeProviderProps) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('color-scheme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-color-scheme', colorScheme);
    localStorage.setItem('color-scheme', colorScheme);

    const accentColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--cl-accent')
      .trim();

    return applyFavicon(accentColor);
  }, [colorScheme]);

  const value = useMemo(
    () => ({ colorScheme, setColorScheme }),
    [colorScheme]
  );

  return <ColorSchemeContext.Provider value={value}>{children}</ColorSchemeContext.Provider>;
}