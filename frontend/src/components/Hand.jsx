import Card from './Card'

function Hand({ cards, title, value, isDealer }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-lg font-semibold text-gray-700">
        {title} {value !== null && `(${value})`}
      </div>
      <div className="flex gap-2">
        {cards.map((card, index) => (
          <Card key={index} card={card} index={index} />
        ))}
      </div>
    </div>
  )
}

export default Hand
