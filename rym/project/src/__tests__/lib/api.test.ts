import { fetchCharacters, getUniqueSpecies } from '@/lib/api'

// Mock fetch globally
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>

const mockCharacterResponse = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character?page=2',
    prev: null
  },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Male',
      origin: { name: 'Earth (C-137)', url: '' },
      location: { name: 'Citadel of Ricks', url: '' },
      image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
      episode: ['https://rickandmortyapi.com/api/episode/1'],
      url: '',
      created: '2017-11-04T18:48:46.250Z'
    }
  ]
}

describe('API functions', () => {
  beforeEach(() => {
    mockFetch.mockClear()
  })

  describe('fetchCharacters', () => {
    it('fetches characters with default parameters', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharacterResponse,
      } as Response)

      const result = await fetchCharacters()

      expect(mockFetch).toHaveBeenCalledWith(
        'https://rickandmortyapi.com/api/character?page=1',
        { cache: 'no-store' }
      )
      expect(result).toEqual(mockCharacterResponse)
    })

    it('fetches characters with search parameters', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharacterResponse,
      } as Response)

      await fetchCharacters(2, 'Rick', 'Alive', 'Human', 'Male')

      expect(mockFetch).toHaveBeenCalledWith(
        'https://rickandmortyapi.com/api/character?page=2&name=Rick&status=Alive&species=Human&gender=Male',
        { cache: 'no-store' }
      )
    })

    it('handles empty search parameters correctly', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharacterResponse,
      } as Response)

      await fetchCharacters(1, '', '', '', '')

      expect(mockFetch).toHaveBeenCalledWith(
        'https://rickandmortyapi.com/api/character?page=1',
        { cache: 'no-store' }
      )
    })

    it('handles 404 responses correctly', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response)

      const result = await fetchCharacters(999)

      expect(result).toEqual({
        info: { count: 0, pages: 0, next: null, prev: null },
        results: []
      })
    })

    it('throws error for non-404 HTTP errors', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response)

      await expect(fetchCharacters()).rejects.toThrow('Failed to fetch characters: 500')
    })

    it('trims whitespace from search parameters', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharacterResponse,
      } as Response)

      await fetchCharacters(1, '  Rick  ', '  Alive  ', '  Human  ', '  Male  ')

      expect(mockFetch).toHaveBeenCalledWith(
        'https://rickandmortyapi.com/api/character?page=1&name=Rick&status=Alive&species=Human&gender=Male',
        { cache: 'no-store' }
      )
    })
  })

  describe('getUniqueSpecies', () => {
    it('fetches and returns unique species', async () => {
      const mockSpeciesResponse = {
        info: { count: 826, pages: 42, next: null, prev: null },
        results: [
          { ...mockCharacterResponse.results[0], species: 'Human' },
          { ...mockCharacterResponse.results[0], species: 'Alien' },
          { ...mockCharacterResponse.results[0], species: 'Human' }, // Duplicate
        ]
      }

      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => mockSpeciesResponse,
      } as Response)

      const result = await getUniqueSpecies()

      expect(result).toEqual(['Alien', 'Human']) // Should be sorted and unique
    })

    it('handles API errors gracefully', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      const result = await getUniqueSpecies()

      expect(result).toEqual(['Human', 'Alien', 'Robot', 'Animal', 'Mythological Creature'])
    })

    it('handles HTTP errors gracefully', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        status: 500,
      } as Response)

      const result = await getUniqueSpecies()

      expect(result).toEqual(['Human', 'Alien', 'Robot', 'Animal', 'Mythological Creature'])
    })

    it('filters out empty species', async () => {
      const mockSpeciesResponse = {
        info: { count: 826, pages: 42, next: null, prev: null },
        results: [
          { ...mockCharacterResponse.results[0], species: 'Human' },
          { ...mockCharacterResponse.results[0], species: '' },
          { ...mockCharacterResponse.results[0], species: '   ' }, // Whitespace only
          { ...mockCharacterResponse.results[0], species: 'Alien' },
        ]
      }

      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => mockSpeciesResponse,
      } as Response)

      const result = await getUniqueSpecies()

      expect(result).toEqual(['Alien', 'Human'])
    })
  })
})