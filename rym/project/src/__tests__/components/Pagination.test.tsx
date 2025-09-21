import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pagination from '@/components/Pagination'

describe('Pagination', () => {
  const mockOnPageChange = jest.fn()

  beforeEach(() => {
    mockOnPageChange.mockClear()
  })

  it('does not render when totalPages is 1 or less', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} onPageChange={mockOnPageChange} />
    )
    
    expect(container.firstChild).toBeNull()
  })

  it('renders pagination when totalPages > 1', () => {
    render(
      <Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    expect(screen.getByText('Previous')).toBeInTheDocument()
    expect(screen.getByText('Next')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('disables Previous button on first page', () => {
    render(
      <Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const prevButton = screen.getByText('Previous').closest('button')
    expect(prevButton).toBeDisabled()
  })

  it('disables Next button on last page', () => {
    render(
      <Pagination currentPage={5} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const nextButton = screen.getByText('Next').closest('button')
    expect(nextButton).toBeDisabled()
  })

  it('highlights current page', () => {
    render(
      <Pagination currentPage={3} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const currentPageButton = screen.getByText('3').closest('button')
    expect(currentPageButton).toHaveClass('bg-green-500')
  })

  it('calls onPageChange when page number is clicked', async () => {
    const user = userEvent.setup()
    render(
      <Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const pageButton = screen.getByText('2')
    await user.click(pageButton)
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2)
  })

  it('calls onPageChange when Previous button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <Pagination currentPage={3} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const prevButton = screen.getByText('Previous')
    await user.click(prevButton)
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2)
  })

  it('calls onPageChange when Next button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <Pagination currentPage={2} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const nextButton = screen.getByText('Next')
    await user.click(nextButton)
    
    expect(mockOnPageChange).toHaveBeenCalledWith(3)
  })

  it('shows ellipsis for large page counts', () => {
    render(
      <Pagination currentPage={10} totalPages={20} onPageChange={mockOnPageChange} />
    )
    
    // Should show ellipsis (MoreHorizontal icons)
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(5) // Previous, pages, Next, plus ellipsis
  })

  it('does not call onPageChange for current page', async () => {
    const user = userEvent.setup()
    render(
      <Pagination currentPage={3} totalPages={5} onPageChange={mockOnPageChange} />
    )
    
    const currentPageButton = screen.getByText('3')
    await user.click(currentPageButton)
    
    expect(mockOnPageChange).not.toHaveBeenCalled()
  })
})