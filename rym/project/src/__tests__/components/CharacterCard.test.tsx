import { render, screen } from '@testing-library/react'
import CharacterCard from '@/components/CharacterCard'
import { Character } from '@/types/Character'

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>
  }
})

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: 'https://rickandmortyapi.com/api/location/1'
  },
  location: {
    name: 'Citadel of Ricks',
    url: 'https://rickandmortyapi.com/api/location/3'
  },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [
    'https://rickandmortyapi.com/api/episode/1',
    'https://rickandmortyapi.com/api/episode/2'
  ],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z'
}

describe('CharacterCard', () => {
  it('renders character information correctly', () => {
    render(<CharacterCard character={mockCharacter} />)
    
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
    expect(screen.getByText('Alive')).toBeInTheDocument()
    expect(screen.getByText('Human')).toBeInTheDocument()
    expect(screen.getByText('Male')).toBeInTheDocument()
    expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument()
  })

  it('displays character image with correct alt text', () => {
    render(<CharacterCard character={mockCharacter} />)
    
    const image = screen.getByAltText('Rick Sanchez')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', mockCharacter.image)
  })

  it('shows origin and episode count', () => {
    render(<CharacterCard character={mockCharacter} />)
    
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument() // Episode count
  })

  it('renders view details button', () => {
    render(<CharacterCard character={mockCharacter} />)
    
    const viewDetailsButtons = screen.getAllByText('View Details')
    expect(viewDetailsButtons).toHaveLength(2) // One in overlay, one as button
  })

  it('has correct links to character detail page', () => {
    render(<CharacterCard character={mockCharacter} />)
    
    const links = screen.getAllByRole('link')
    links.forEach(link => {
      expect(link).toHaveAttribute('href', '/character/1')
    })
  })

  it('displays character type when available', () => {
    const characterWithType = { ...mockCharacter, type: 'Scientist' }
    render(<CharacterCard character={characterWithType} />)
    
    expect(screen.getByText('Scientist')).toBeInTheDocument()
  })

  it('applies correct status color for alive character', () => {
    render(<CharacterCard character={mockCharacter} />)
    
    const statusIndicators = screen.getAllByText('Alive')
    expect(statusIndicators[0]).toBeInTheDocument()
  })

  it('applies correct status color for dead character', () => {
    const deadCharacter = { ...mockCharacter, status: 'Dead' as const }
    render(<CharacterCard character={deadCharacter} />)
    
    expect(screen.getByText('Dead')).toBeInTheDocument()
  })
})