import { useState, useEffect } from 'react'
import Hand from './components/Hand'
import Controls from './components/Controls'
import GameResult from './components/GameResult'
import Stats from './components/Stats'
import BetSelector from './components/BetSelector'
import { newGame, hit, stand, getStats } from './api'

function App() {
  const [gameId, setGameId] = useState(null)
  const [gameState, setGameState] = useState(null)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [bet, setBet] = useState(10)

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    try {
      const data = await getStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to load stats')
    }
  }

  async function handleNewGame() {
    setLoading(true)
    try {
      const data = await newGame(bet)
      setGameId(data.game_id)
      setGameState(data)
      if (data.game_over) {
        loadStats()
      }
    } catch (error) {
      console.error('Failed to start game')
    }
    setLoading(false)
  }

  async function handleHit() {
    if (!gameId) return
    setLoading(true)
    try {
      const data = await hit(gameId)
      setGameState(data)
      if (data.game_over) {
        loadStats()
      }
    } catch (error) {
      console.error('Failed to hit')
    }
    setLoading(false)
  }

  async function handleStand() {
    if (!gameId) return
    setLoading(true)
    try {
      const data = await stand(gameId)
      setGameState(data)
      if (data.game_over) {
        loadStats()
      }
    } catch (error) {
      console.error('Failed to stand')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-800 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8 tracking-wide">Blackjack</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="rounded-[48px] border-[10px] border-amber-900/80 bg-gradient-to-b from-green-800 to-green-900 shadow-2xl ring-1 ring-black/40">
              <div className="rounded-[40px] border border-green-950/60 p-8 min-h-96 bg-gradient-to-br from-green-700 to-green-800">
                {!gameState ? (
                  <div className="flex flex-col items-center justify-center h-80 gap-6">
                    <p className="text-white text-xl">Start a new game to play</p>
                    <div className="bg-green-950/40 border border-green-950/60 rounded-2xl px-6 py-4 flex flex-col items-center gap-4 shadow-inner">
                      <BetSelector bet={bet} setBet={setBet} disabled={loading} />
                      <button
                        onClick={handleNewGame}
                        disabled={loading}
                        className="px-8 py-3 bg-amber-600 text-white rounded-full font-medium text-lg hover:bg-amber-700 disabled:opacity-50"
                      >
                        Start Game
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-8">
                    <Hand
                      cards={gameState.dealer_hand}
                      title="Dealer"
                      value={gameState.dealer_value}
                      isDealer
                    />

                    {gameState.game_over && (
                      <GameResult result={gameState.result} winnings={gameState.winnings} />
                    )}

                    <Hand
                      cards={gameState.player_hand}
                      title="Player"
                      value={gameState.player_value}
                    />

                    <div className="w-full flex items-center justify-center">
                      <div className="bg-green-950/40 border border-green-950/60 rounded-2xl px-6 py-4 flex flex-col items-center gap-4 shadow-inner">
                        {gameState.game_over && (
                          <BetSelector bet={bet} setBet={setBet} disabled={loading} />
                        )}
                        <Controls
                          onHit={handleHit}
                          onStand={handleStand}
                          onNewGame={handleNewGame}
                          gameOver={gameState.game_over}
                          loading={loading}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Stats stats={stats} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
