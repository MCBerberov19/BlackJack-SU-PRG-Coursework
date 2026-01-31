const API_URL = 'http://localhost:8000/api'

export async function getStats() {
  const response = await fetch(`${API_URL}/stats`)
  return response.json()
}

export async function newGame(bet = 10) {
  const response = await fetch(`${API_URL}/game/new`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bet })
  })
  return response.json()
}

export async function hit(gameId) {
  const response = await fetch(`${API_URL}/game/${gameId}/hit`, {
    method: 'POST'
  })
  return response.json()
}

export async function stand(gameId) {
  const response = await fetch(`${API_URL}/game/${gameId}/stand`, {
    method: 'POST'
  })
  return response.json()
}

export async function getHistory() {
  const response = await fetch(`${API_URL}/history`)
  return response.json()
}
