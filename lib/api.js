const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'API error')
  }

  return response.json()
}

export function signIn({ email, password }) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  })
}

export function getDashboard() {
  return request('/dashboard')
}

export function getOffers() {
  return request('/offers')
}

export function getCandidates() {
  return request('/candidates')
}

const api = {
  request,
  signIn,
  getDashboard,
  getOffers,
  getCandidates
}

export default api
