import { render, screen } from '@testing-library/react'
import CandidateCard from '../../components/CandidateCard'

describe('CandidateCard', () => {
  it('affiche un placeholder', () => {
    const { container } = render(<CandidateCard placeholder />)
    expect(container.querySelector('.bg-gray-200')).toBeInTheDocument()
  })

  it('affiche les données du candidat', () => {
    render(<CandidateCard candidate={{ name: 'Alice Martin', title: 'Data Scientist', match: 88 }} />)

    expect(screen.getByText('Alice Martin')).toBeInTheDocument()
    expect(screen.getByText('Data Scientist')).toBeInTheDocument()
    expect(screen.getByText('88%')).toBeInTheDocument()
  })
})
