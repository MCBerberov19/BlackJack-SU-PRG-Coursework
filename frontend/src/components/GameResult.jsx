function GameResult({ result, winnings }) {
  if (!result) return null

  const messages = {
    blackjack: 'Blackjack! You Win!',
    win: 'You Win!',
    dealer_bust: 'Dealer Busts! You Win!',
    lose: 'You Lose',
    bust: 'Bust! You Lose',
    tie: 'Push (Tie)'
  }

  const isWin = ['blackjack', 'win', 'dealer_bust'].includes(result)
  const isTie = result === 'tie'

  return (
    <div className={`text-center p-4 rounded-lg ${isWin ? 'bg-green-100' : isTie ? 'bg-yellow-100' : 'bg-red-100'}`}>
      <div className={`text-2xl font-bold ${isWin ? 'text-green-700' : isTie ? 'text-yellow-700' : 'text-red-700'}`}>
        {messages[result]}
      </div>
      <div className={`text-lg mt-1 ${winnings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
        {winnings >= 0 ? '+' : ''}{winnings}
      </div>
    </div>
  )
}

export default GameResult
