'use client';

import { useState, useEffect, useCallback } from 'react';
import { Character, FilterOptions, SortOptions } from '@/types/Character';
import { fetchCharacters } from '@/lib/api';

export const useCharacters = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    status: '',
    species: '',
    gender: ''
  });
  const [sortOptions, setSortOptions] = useState<SortOptions>({
    field: 'name',
    direction: 'asc'
  });

  const loadCharacters = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await fetchCharacters(
        page,
        searchTerm,
        filters.status,
        filters.species,
        filters.gender
      );
      
      let sortedCharacters = [...data.results];
      
      // Apply sorting
      sortedCharacters.sort((a, b) => {
        let aValue = a[sortOptions.field];
        let bValue = b[sortOptions.field];
        
        if (typeof aValue === 'string') aValue = aValue.toLowerCase();
        if (typeof bValue === 'string') bValue = bValue.toLowerCase();
        
        if (sortOptions.direction === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
      
      setCharacters(sortedCharacters);
      setTotalPages(data.info.pages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setCharacters([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page, searchTerm, filters, sortOptions]);

  useEffect(() => {
    loadCharacters();
  }, [loadCharacters]);

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page when searching
  }, []);

  const handleFilterChange = useCallback((newFilters: Partial<FilterOptions>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPage(1); // Reset to first page when filtering
  }, []);

  const handleSortChange = useCallback((newSort: SortOptions) => {
    setSortOptions(newSort);
    // Don't reset page when sorting
  }, []);

  const goToPage = useCallback((newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== page) {
      setPage(newPage);
      // Scroll to top when changing pages
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [totalPages, page]);

  return {
    characters,
    loading,
    error,
    page,
    totalPages,
    searchTerm,
    filters,
    sortOptions,
    handleSearch,
    handleFilterChange,
    handleSortChange,
    goToPage
  };
};