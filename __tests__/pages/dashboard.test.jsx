import { render, screen } from '@testing-library/react'
import DashboardPage from '../../app/page'
import * as api from '../../lib/api'

vi.mock('../../lib/api', () => ({
  getDashboard: vi.fn()
}))

describe('DashboardPage', () => {
  it('affiche les données dashboard', async () => {
    api.getDashboard.mockResolvedValueOnce({
      offers: [
        { id: '1', title: 'Dev Fullstack', location: 'Lyon', openings: 1, summary: 'Node + React', matchScore: 90 }
      ],
      topCandidates: [{ id: '2', name: 'Lina', title: 'Fullstack Engineer', match: 95 }]
    })

    render(await DashboardPage())

    expect(screen.getByText('Dashboard RH')).toBeInTheDocument()
    expect(screen.getByText('Dev Fullstack')).toBeInTheDocument()
    expect(screen.getByText('Lina')).toBeInTheDocument()
  })
})
