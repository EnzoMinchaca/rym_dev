import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '@/components/SearchBar'

describe('SearchBar', () => {
  const mockOnSearch = jest.fn()

  beforeEach(() => {
    mockOnSearch.mockClear()
  })

  it('renders search input with placeholder', () => {
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Search characters...')
    expect(input).toBeInTheDocument()
  })

  it('renders custom placeholder when provided', () => {
    render(<SearchBar onSearch={mockOnSearch} placeholder="Custom placeholder" />)
    
    const input = screen.getByPlaceholderText('Custom placeholder')
    expect(input).toBeInTheDocument()
  })

  it('calls onSearch with debounced input', async () => {
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Search characters...')
    
    await user.type(input, 'Rick')
    
    // Should not call immediately
    expect(mockOnSearch).not.toHaveBeenCalled()
    
    // Should call after debounce delay
    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('Rick')
    }, { timeout: 500 })
  })

  it('shows clear button when input has value', async () => {
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Search characters...')
    
    await user.type(input, 'Morty')
    
    const clearButton = screen.getByRole('button')
    expect(clearButton).toBeInTheDocument()
  })

  it('clears input when clear button is clicked', async () => {
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Search characters...')
    
    await user.type(input, 'Morty')
    
    const clearButton = screen.getByRole('button')
    await user.click(clearButton)
    
    expect(input).toHaveValue('')
  })

  it('has proper accessibility attributes', () => {
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText('Search characters...')
    expect(input).toHaveAttribute('type', 'text')
  })
})