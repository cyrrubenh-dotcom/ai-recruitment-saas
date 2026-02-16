import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginPage from '../../app/login/page'
import * as api from '../../lib/api'

vi.mock('../../lib/api', () => ({
  signIn: vi.fn()
}))

describe('LoginPage', () => {
  it('envoie les identifiants de connexion', async () => {
    const user = userEvent.setup()
    const signInSpy = api.signIn.mockResolvedValueOnce({ ok: true })

    render(<LoginPage />)

    await user.type(screen.getByPlaceholderText('Email'), 'hr@matchai.test')
    await user.type(screen.getByPlaceholderText('Mot de passe'), 'secret123')
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(signInSpy).toHaveBeenCalledWith({ email: 'hr@matchai.test', password: 'secret123' })
  })
})
