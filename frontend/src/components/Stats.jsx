function Stats({ stats }) {
  if (!stats) return null

  return (
    <div className="bg-gray-100 rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">Statistics</h3>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="text-gray-600">Games Played:</div>
        <div className="font-medium text-right">{stats.total_games}</div>
        <div className="text-gray-600">Wins:</div>
        <div className="font-medium text-right text-green-600">{stats.wins}</div>
        <div className="text-gray-600">Losses:</div>
        <div className="font-medium text-right text-red-600">{stats.losses}</div>
        <div className="text-gray-600">Ties:</div>
        <div className="font-medium text-right text-yellow-600">{stats.ties}</div>
        <div className="text-gray-600">Total Winnings:</div>
        <div className={`font-medium text-right ${stats.total_winnings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {stats.total_winnings >= 0 ? '+' : ''}{stats.total_winnings}
        </div>
      </div>
    </div>
  )
}

export default Stats
