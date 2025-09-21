import { render, screen, waitFor } from '@testing-library/react'
import Home from '@/app/page'
import { useCharacters } from '@/hooks/useCharacters'

// Mock the useCharacters hook
jest.mock('@/hooks/useCharacters')
const mockUseCharacters = useCharacters as jest.MockedFunction<typeof useCharacters>

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive' as const,
  species: 'Human',
  type: '',
  gender: 'Male' as const,
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: '',
  created: '2017-11-04T18:48:46.250Z'
}

const defaultHookReturn = {
  characters: [mockCharacter],
  loading: false,
  error: null,
  page: 1,
  totalPages: 5,
  searchTerm: '',
  filters: { status: '', species: '', gender: '' },
  sortOptions: { field: 'name' as const, direction: 'asc' as const },
  handleSearch: jest.fn(),
  handleFilterChange: jest.fn(),
  handleSortChange: jest.fn(),
  goToPage: jest.fn()
}

describe('Home Page', () => {
  beforeEach(() => {
    mockUseCharacters.mockReturnValue(defaultHookReturn)
  })

  it('renders the main heading', () => {
    render(<Home />)
    
    expect(screen.getByText('Rick & Morty Explorer')).toBeInTheDocument()
    expect(screen.getByText('Discover characters from the multiverse')).toBeInTheDocument()
  })

  it('displays character count', () => {
    render(<Home />)
    
    expect(screen.getByText('1 characters found')).toBeInTheDocument()
  })

  it('renders search bar and filter controls', () => {
    render(<Home />)
    
    expect(screen.getByPlaceholderText('Search characters...')).toBeInTheDocument()
    expect(screen.getByText('Filters & Sort')).toBeInTheDocument()
  })

  it('renders character cards when characters are loaded', () => {
    render(<Home />)
    
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
  })

  it('renders pagination when totalPages > 1', () => {
    render(<Home />)
    
    // Should render both top and bottom pagination
    const paginationElements = screen.getAllByText('Previous')
    expect(paginationElements).toHaveLength(2) // Top and bottom pagination
  })

  it('does not render pagination when totalPages <= 1', () => {
    mockUseCharacters.mockReturnValue({
      ...defaultHookReturn,
      totalPages: 1
    })
    
    render(<Home />)
    
    expect(screen.queryByText('Previous')).not.toBeInTheDocument()
  })

  it('shows loading spinner when loading', () => {
    mockUseCharacters.mockReturnValue({
      ...defaultHookReturn,
      loading: true,
      characters: []
    })
    
    render(<Home />)
    
    // Loading spinner should be present
    expect(screen.getByTestId('loading-spinner') || screen.getByRole('status')).toBeInTheDocument()
  })

  it('shows error message when there is an error', () => {
    mockUseCharacters.mockReturnValue({
      ...defaultHookReturn,
      loading: false,
      error: 'Failed to fetch characters',
      characters: []
    })
    
    render(<Home />)
    
    expect(screen.getByText('Error loading characters:')).toBeInTheDocument()
    expect(screen.getByText('Failed to fetch characters')).toBeInTheDocument()
  })

  it('shows no characters found message when no results', () => {
    mockUseCharacters.mockReturnValue({
      ...defaultHookReturn,
      loading: false,
      error: null,
      characters: []
    })
    
    render(<Home />)
    
    expect(screen.getByText('No characters found')).toBeInTheDocument()
    expect(screen.getByText('Try adjusting your search or filter criteria.')).toBeInTheDocument()
  })

  it('displays current page information in footer', () => {
    render(<Home />)
    
    expect(screen.getByText('Page 1 of 5')).toBeInTheDocument()
  })

  it('shows API attribution in footer', () => {
    render(<Home />)
    
    expect(screen.getByText('Data provided by the Rick and Morty API')).toBeInTheDocument()
  })
})