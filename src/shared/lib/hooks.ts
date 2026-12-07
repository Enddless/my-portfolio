import { useEffect, type RefObject } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from '@/app/store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export function useAppear(
  ref: RefObject<HTMLElement | null>,
  options: { className?: string; threshold?: number } = {},
) {
  const { className = 'section-appear--visible', threshold = 0.15 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add(className);
            observer.unobserve(el);
          }
        });
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, className, threshold]);
}