import { render, screen } from '@testing-library/react'
import JobCard from '../../components/JobCard'

describe('JobCard', () => {
  it('affiche un squelette en mode placeholder', () => {
    const { container } = render(<JobCard placeholder />)
    expect(container.querySelectorAll('.bg-gray-200').length).toBeGreaterThan(0)
  })

  it('affiche les informations de poste', () => {
    render(
      <JobCard
        job={{
          title: 'Product Designer',
          location: 'Paris',
          openings: 2,
          summary: 'Design system & UX',
          matchScore: 92
        }}
      />
    )

    expect(screen.getByText('Product Designer')).toBeInTheDocument()
    expect(screen.getByText('Paris')).toBeInTheDocument()
    expect(screen.getByText('2 postes')).toBeInTheDocument()
    expect(screen.getByText('92%')).toBeInTheDocument()
  })
})
