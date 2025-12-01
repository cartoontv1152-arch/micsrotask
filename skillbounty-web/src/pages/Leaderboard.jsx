import { Trophy, Medal, Award, TrendingUp, Users, Crown } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

export default function Leaderboard() {
  const { data: leaders } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      return [
        { rank: 1, name: '0xabc...123', earnings: 5420, tasks: 89, reputation: 5420, type: 'hunter' },
        { rank: 2, name: '0xdef...456', earnings: 4890, tasks: 76, reputation: 4890, type: 'hunter' },
        { rank: 3, name: '0xghi...789', earnings: 4320, tasks: 68, reputation: 4320, type: 'hunter' },
        { rank: 4, name: '0xjkl...012', earnings: 3890, tasks: 61, reputation: 3890, type: 'hunter' },
        { rank: 5, name: '0xmno...345', earnings: 3450, tasks: 54, reputation: 3450, type: 'hunter' },
      ]
    },
  })

  const topCreators = [
    { rank: 1, name: '0xcreator1', bounties: 45, spent: 2250, rating: 4.9 },
    { rank: 2, name: '0xcreator2', bounties: 38, spent: 1900, rating: 4.8 },
    { rank: 3, name: '0xcreator3', bounties: 32, spent: 1600, rating: 4.7 },
  ]

  const getRankIcon = (rank) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400" />
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-300" />
    if (rank === 3) return <Award className="w-6 h-6 text-orange-400" />
    return <span className="text-white/60 font-bold">#{rank}</span>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Leaderboard</h1>
        <p className="text-white/70">Top performers in the Skill Bounty marketplace</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Hunters */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <h2 className="text-2xl font-bold text-white">Top Hunters</h2>
          </div>
          <div className="space-y-3">
            {leaders?.map((leader) => (
              <div
                key={leader.rank}
                className={`p-4 rounded-lg border ${
                  leader.rank <= 3
                    ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-400/30'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10">
                    {getRankIcon(leader.rank)}
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-semibold">{leader.name}</div>
                    <div className="text-white/60 text-sm">
                      {leader.tasks} tasks • Rep: {leader.reputation}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-yellow-400 font-bold text-lg">${leader.earnings}</div>
                    <div className="text-white/60 text-xs">Earnings</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Creators */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-blue-400" />
            <h2 className="text-2xl font-bold text-white">Top Creators</h2>
          </div>
          <div className="space-y-3">
            {topCreators.map((creator) => (
              <div
                key={creator.rank}
                className={`p-4 rounded-lg border ${
                  creator.rank <= 3
                    ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-400/30'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10">
                    {getRankIcon(creator.rank)}
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-semibold">{creator.name}</div>
                    <div className="text-white/60 text-sm">
                      {creator.bounties} bounties • {creator.rating}★
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-400 font-bold text-lg">${creator.spent}</div>
                    <div className="text-white/60 text-xs">Total Spent</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
          <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
          <div className="text-3xl font-bold text-white mb-1">$125,450</div>
          <div className="text-white/60 text-sm">Total Paid Out</div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
          <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          <div className="text-3xl font-bold text-white mb-1">1,234</div>
          <div className="text-white/60 text-sm">Active Users</div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
          <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
          <div className="text-3xl font-bold text-white mb-1">98.5%</div>
          <div className="text-white/60 text-sm">Success Rate</div>
        </div>
      </div>
    </div>
  )
}

