'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useMemo } from 'react';

interface FilterState {
  brand: string | null;
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  search: string | null;
}

/**
 * useFilters Hook
 * Syncs UI state directly with URL Search Parameters.
 * Error-free and zero-dependency.
 */
export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Extract current filters from URL
  const filters = useMemo((): FilterState => {
    return {
      brand: searchParams.get('brand'),
      category: searchParams.get('category'),
      minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : null,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : null,
      search: searchParams.get('search'),
    };
  }, [searchParams]);

  // 2. Update a single filter and push to URL
  const setFilter = useCallback((name: keyof FilterState, value: string | number | null) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === null || value === '' || value === 0) {
      params.delete(name);
    } else {
      params.set(name, String(value));
    }

    // Push the new URL without a full page refresh
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [pathname, router, searchParams]);

  // 3. Clear all active filters
  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [pathname, router]);

  return {
    filters,
    setFilter,
    clearFilters,
    // Helper to check if any filters are active (useful for showing a "Clear All" button)
    hasActiveFilters: searchParams.toString().length > 0
  };
}