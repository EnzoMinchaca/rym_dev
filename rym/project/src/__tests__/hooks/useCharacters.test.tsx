import { renderHook, waitFor } from '@testing-library/react'
import { act } from 'react-dom/test-utils'
import { useCharacters } from '@/hooks/useCharacters'
import { fetchCharacters } from '@/lib/api'

// Mock the API
jest.mock('@/lib/api')
const mockFetchCharacters = fetchCharacters as jest.MockedFunction<typeof fetchCharacters>

const mockApiResponse = {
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

describe('useCharacters', () => {
  beforeEach(() => {
    mockFetchCharacters.mockClear()
    mockFetchCharacters.mockResolvedValue(mockApiResponse)
  })

  it('initializes with correct default values', () => {
    const { result } = renderHook(() => useCharacters())
    
    expect(result.current.characters).toEqual([])
    expect(result.current.loading).toBe(true)
    expect(result.current.error).toBe(null)
    expect(result.current.page).toBe(1)
    expect(result.current.totalPages).toBe(1)
    expect(result.current.searchTerm).toBe('')
    expect(result.current.filters).toEqual({
      status: '',
      species: '',
      gender: ''
    })
    expect(result.current.sortOptions).toEqual({
      field: 'name',
      direction: 'asc'
    })
  })

  it('loads characters on mount', async () => {
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(mockFetchCharacters).toHaveBeenCalledWith(1, '', '', '', '')
    expect(result.current.characters).toHaveLength(1)
    expect(result.current.totalPages).toBe(42)
  })

  it('handles search correctly', async () => {
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    act(() => {
      result.current.handleSearch('Rick')
    })
    
    await waitFor(() => {
      expect(mockFetchCharacters).toHaveBeenCalledWith(1, 'Rick', '', '', '')
    })
    
    expect(result.current.page).toBe(1) // Should reset to page 1
  })

  it('handles filter changes correctly', async () => {
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    act(() => {
      result.current.handleFilterChange({ status: 'Alive' })
    })
    
    await waitFor(() => {
      expect(mockFetchCharacters).toHaveBeenCalledWith(1, '', 'Alive', '', '')
    })
    
    expect(result.current.filters.status).toBe('Alive')
    expect(result.current.page).toBe(1) // Should reset to page 1
  })

  it('handles sort changes correctly', async () => {
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    act(() => {
      result.current.handleSortChange({ field: 'status', direction: 'desc' })
    })
    
    expect(result.current.sortOptions).toEqual({
      field: 'status',
      direction: 'desc'
    })
  })

  it('handles page changes correctly', async () => {
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    act(() => {
      result.current.goToPage(2)
    })
    
    await waitFor(() => {
      expect(mockFetchCharacters).toHaveBeenCalledWith(2, '', '', '', '')
    })
    
    expect(result.current.page).toBe(2)
  })

  it('handles API errors correctly', async () => {
    mockFetchCharacters.mockRejectedValue(new Error('API Error'))
    
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.error).toBe('API Error')
    expect(result.current.characters).toEqual([])
  })

  it('sorts characters correctly', async () => {
    const multipleCharacters = {
      ...mockApiResponse,
      results: [
        { ...mockApiResponse.results[0], name: 'Zeta', status: 'Dead' },
        { ...mockApiResponse.results[0], name: 'Alpha', status: 'Alive' }
      ]
    }
    
    mockFetchCharacters.mockResolvedValue(multipleCharacters)
    
    const { result } = renderHook(() => useCharacters())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    // Should be sorted by name ascending by default
    expect(result.current.characters[0].name).toBe('Alpha')
    expect(result.current.characters[1].name).toBe('Zeta')
  })
})