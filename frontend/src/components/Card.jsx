import { useState, useEffect } from 'react'

const suitSymbols = {
  Hearts: '\u2665',
  Diamonds: '\u2666',
  Clubs: '\u2663',
  Spades: '\u2660'
}

function Card({ card, index = 0 }) {
  const [isDealt, setIsDealt] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDealt(true)
    }, index * 150)
    return () => clearTimeout(timer)
  }, [index])

  if (card.rank === 'hidden') {
    return (
      <div
        className={`w-24 h-36 rounded-xl shadow-lg transform transition-all duration-500 ease-out ${
          isDealt ? 'translate-y-0 opacity-100 rotate-0' : '-translate-y-20 opacity-0 -rotate-12'
        }`}
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl border-2 border-blue-950 flex items-center justify-center">
          <div className="w-16 h-24 border-2 border-blue-500 rounded-lg bg-blue-800">
            <div className="w-full h-full flex items-center justify-center">
              <div className="grid grid-cols-3 gap-1 p-2">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-blue-500 rounded-full opacity-60"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const isRed = card.suit === 'Hearts' || card.suit === 'Diamonds'
  const symbol = suitSymbols[card.suit]
  const colorClass = isRed ? 'text-red-600' : 'text-gray-900'

  return (
    <div
      className={`w-24 h-36 rounded-xl shadow-lg transform transition-all duration-500 ease-out ${
        isDealt ? 'translate-y-0 opacity-100 rotate-0' : '-translate-y-20 opacity-0 -rotate-12'
      }`}
    >
      <div className="w-full h-full bg-white rounded-xl border border-gray-200 flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-50"></div>
        
        <div className="relative z-10 flex flex-col h-full p-1.5">
          <div className={`flex flex-col items-start leading-none ${colorClass}`}>
            <span className="text-sm font-bold">{card.rank}</span>
            <span className="text-xs">{symbol}</span>
          </div>
          
          <div className={`flex-1 flex items-center justify-center ${colorClass}`}>
            <span className="text-4xl">{symbol}</span>
          </div>
          
          <div className={`flex flex-col items-end leading-none rotate-180 ${colorClass}`}>
            <span className="text-sm font-bold">{card.rank}</span>
            <span className="text-xs">{symbol}</span>
          </div>
        </div>
        
        <div className="absolute inset-0 border border-gray-300 rounded-xl pointer-events-none"></div>
      </div>
    </div>
  )
}

export default Card
