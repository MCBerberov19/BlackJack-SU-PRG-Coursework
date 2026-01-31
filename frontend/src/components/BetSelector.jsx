function BetSelector({ bet, setBet, disabled }) {
  const betOptions = [5, 10, 25, 50, 100]

  return (
    <div className="flex items-center gap-3">
      <span className="text-gray-700 font-medium">Bet:</span>
      <div className="flex gap-2">
        {betOptions.map((amount) => (
          <button
            key={amount}
            onClick={() => setBet(amount)}
            disabled={disabled}
            className={`px-3 py-1 rounded border ${
              bet === amount
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {amount}
          </button>
        ))}
      </div>
    </div>
  )
}

export default BetSelector
