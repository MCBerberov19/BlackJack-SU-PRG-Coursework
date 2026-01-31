function Controls({ onHit, onStand, onNewGame, gameOver, loading }) {
  return (
    <div className="flex gap-4">
      {!gameOver ? (
        <>
          <button
            onClick={onHit}
            disabled={loading}
            className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Hit
          </button>
          <button
            onClick={onStand}
            disabled={loading}
            className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Stand
          </button>
        </>
      ) : (
        <button
          onClick={onNewGame}
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          New Game
        </button>
      )}
    </div>
  )
}

export default Controls
