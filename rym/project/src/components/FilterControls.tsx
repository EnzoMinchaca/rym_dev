'use client';

import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
import { FilterOptions, SortOptions } from '@/types/Character';
import { getUniqueSpecies } from '@/lib/api';

interface FilterControlsProps {
  filters: FilterOptions;
  sortOptions: SortOptions;
  onFilterChange: (filters: Partial<FilterOptions>) => void;
  onSortChange: (sort: SortOptions) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({
  filters,
  sortOptions,
  onFilterChange,
  onSortChange
}) => {
  const [species, setSpecies] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    getUniqueSpecies().then(setSpecies);
  }, []);

  const statusOptions = ['', 'Alive', 'Dead', 'unknown'];
  const genderOptions = ['', 'Female', 'Male', 'Genderless', 'unknown'];
  const sortFields = [
    { value: 'name', label: 'Name' },
    { value: 'status', label: 'Status' },
    { value: 'species', label: 'Species' }
  ];

  return (
    <div className="w-full">
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm 
                   border border-gray-300 rounded-xl hover:bg-white/95 transition-all duration-200
                   text-gray-700 font-medium"
      >
        <Filter className="h-4 w-4" />
        Filters & Sort
        <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
      </button>

      {showFilters && (
        <div className="mt-4 p-4 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => onFilterChange({ status: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                {statusOptions.slice(1).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Species Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Species</label>
              <select
                value={filters.species}
                onChange={(e) => onFilterChange({ species: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Species</option>
                {species.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            {/* Gender Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <select
                value={filters.gender}
                onChange={(e) => onFilterChange({ gender: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Genders</option>
                {genderOptions.slice(1).map(gender => (
                  <option key={gender} value={gender}>{gender}</option>
                ))}
              </select>
            </div>

            {/* Sort Controls */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <div className="flex gap-2">
                <select
                  value={sortOptions.field}
                  onChange={(e) => onSortChange({ 
                    ...sortOptions, 
                    field: e.target.value as SortOptions['field'] 
                  })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {sortFields.map(field => (
                    <option key={field.value} value={field.value}>{field.label}</option>
                  ))}
                </select>
                <button
                  onClick={() => onSortChange({ 
                    ...sortOptions, 
                    direction: sortOptions.direction === 'asc' ? 'desc' : 'asc' 
                  })}
                  className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  {sortOptions.direction === 'asc' ? '↑' : '↓'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;