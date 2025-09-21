import { ApiResponse } from '@/types/Character';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const fetchCharacters = async (
  page: number = 1,
  name: string = '',
  status: string = '',
  species: string = '',
  gender: string = ''
): Promise<ApiResponse> => {
  const params = new URLSearchParams();
  
  params.append('page', page.toString());
  if (name.trim()) params.append('name', name.trim());
  if (status.trim()) params.append('status', status.trim());
  if (species.trim()) params.append('species', species.trim());
  if (gender.trim()) params.append('gender', gender.trim());

  const url = `${BASE_URL}/character?${params}`;
  console.log('Fetching:', url); // Debug log
  
  const response = await fetch(url, {
    cache: 'no-store' // Disable caching for now to ensure fresh data
  });
  
  if (!response.ok) {
    if (response.status === 404) {
      return {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: []
      };
    }
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }
  
  const data = await response.json();
  console.log('API Response:', { page, totalPages: data.info.pages, count: data.results.length }); // Debug log
  
  return data;
};

export const getUniqueSpecies = async (): Promise<string[]> => {
  try {
    const response = await fetch(`${BASE_URL}/character`, {
      cache: 'force-cache'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch species data');
    }
    
    const data: ApiResponse = await response.json();
    
    // Get first few pages to collect species variety
    const allSpecies = new Set<string>();
    
    for (let page = 1; page <= Math.min(5, data.info.pages); page++) {
      try {
        const pageResponse = await fetch(`${BASE_URL}/character?page=${page}`, {
          cache: 'force-cache'
        });
        
        if (pageResponse.ok) {
          const pageData: ApiResponse = await pageResponse.json();
          pageData.results.forEach(char => {
            if (char.species && char.species.trim()) {
              allSpecies.add(char.species.trim());
            }
          });
        }
      } catch (error) {
        console.warn(`Error fetching page ${page} for species:`, error);
      }
    }
    
    return Array.from(allSpecies).sort();
  } catch (error) {
    console.error('Error fetching species:', error);
    return ['Human', 'Alien', 'Robot', 'Animal', 'Mythological Creature'];
  }
};