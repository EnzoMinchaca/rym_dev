'use client';

import React from 'react';
import { Users, Zap } from 'lucide-react';
import { useCharacters } from '@/hooks/useCharacters';
import SearchBar from '@/components/SearchBar';
import FilterControls from '@/components/FilterControls';
import CharacterCard from '@/components/CharacterCard';
import Pagination from '@/components/Pagination';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function Home() {
  const {
    characters,
    loading,
    error,
    page,
    totalPages,
    handleSearch,
    handleFilterChange,
    handleSortChange,
    goToPage,
    filters,
    sortOptions
  } = useCharacters();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500 rounded-xl">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Rick & Morty Explorer</h1>
                <p className="text-green-100">Discover characters from the multiverse</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">
                {characters.length} characters found
              </span>
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <SearchBar onSearch={handleSearch} />
            <FilterControls
              filters={filters}
              sortOptions={sortOptions}
              onFilterChange={handleFilterChange}
              onSortChange={handleSortChange}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && <LoadingSpinner />}
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
            <p className="font-medium">Error loading characters:</p>
            <p>{error}</p>
          </div>
        )}
        
        {!loading && !error && characters.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 max-w-md mx-auto">
              <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No characters found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          </div>
        )}
        
        {!loading && !error && characters.length > 0 && (
          <>
            {/* Top Pagination */}
            {totalPages > 1 && (
              <div className="mb-8">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={goToPage}
                />
              </div>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {characters.map(character => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
            
            {/* Bottom Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md border-t border-white/20 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <p className="text-white/80 text-sm">
              Data provided by the Rick and Morty API
            </p>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-green-400" />
              <span className="text-white/80 text-sm font-medium">
                Page {page} of {totalPages}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}