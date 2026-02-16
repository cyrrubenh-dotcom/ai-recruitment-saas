import { render, screen } from '@testing-library/react'
import NavBar from '../../components/NavBar'

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
}))

describe('NavBar', () => {
  it('affiche les liens de navigation principaux', () => {
    render(<NavBar />)

    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Offres' })).toHaveAttribute('href', '/offers')
    expect(screen.getByRole('link', { name: 'Candidats' })).toHaveAttribute('href', '/candidates')
    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/login')
  })
})
