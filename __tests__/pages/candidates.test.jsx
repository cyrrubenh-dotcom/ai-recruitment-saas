import { render, screen } from '@testing-library/react'
import CandidatesPage from '../../app/candidates/page'
import * as api from '../../lib/api'

vi.mock('../../lib/api', () => ({
  getCandidates: vi.fn()
}))

describe('CandidatesPage', () => {
  it('affiche les candidats', async () => {
    api.getCandidates.mockResolvedValueOnce([
      { id: '1', name: 'Sami', title: 'Backend Engineer', match: 81 }
    ])

    render(await CandidatesPage())

    expect(screen.getByText('Candidats')).toBeInTheDocument()
    expect(screen.getByText('Sami')).toBeInTheDocument()
  })
})
