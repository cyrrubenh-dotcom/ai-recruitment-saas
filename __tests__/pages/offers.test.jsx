import { render, screen } from '@testing-library/react'
import OffersPage from '../../app/offers/page'
import * as api from '../../lib/api'

vi.mock('../../lib/api', () => ({
  getOffers: vi.fn()
}))

describe('OffersPage', () => {
  it('affiche une liste d\'offres', async () => {
    api.getOffers.mockResolvedValueOnce([
      { id: '1', title: 'Tech Lead', location: 'Paris', openings: 1, summary: 'Leadership technique', matchScore: 84 }
    ])

    render(await OffersPage())

    expect(screen.getByText('Offres')).toBeInTheDocument()
    expect(screen.getByText('Tech Lead')).toBeInTheDocument()
  })
})
