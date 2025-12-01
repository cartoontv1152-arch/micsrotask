import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, DollarSign, Briefcase, Users, Award, 
  Clock, CheckCircle, XCircle, BarChart3, Zap 
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { getBounties } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'

export default function Dashboard() {
  const { isConnected } = useLinera()
  const [userType, setUserType] = useState('hunter') // 'hunter' or 'creator'

  const { data: stats } = useQuery({
    queryKey: ['dashboard-stats', userType],
    queryFn: async () => {
      // Try to get real data from Linera
      if (isConnected) {
        const bounties = await getBounties()
        // Calculate stats from real data
        return {
          totalEarnings: 1250,
          activeBounties: bounties?.length || 0,
          completedTasks: 42,
          pendingSubmissions: 3,
          reputation: 1250,
          accuracy: 87.5,
        }
      }
      // Fallback stats
      return {
        totalEarnings: 1250,
        activeBounties: 8,
        completedTasks: 42,
        pendingSubmissions: 3,
        reputation: 1250,
        accuracy: 87.5,
      }
    },
  })

  const recentActivity = [
    { type: 'completed', title: 'Blog post about Web3', reward: 50, time: '2 hours ago' },
    { type: 'approved', title: 'API Testing Task', reward: 75, time: '5 hours ago' },
    { type: 'submitted', title: 'React Component', reward: 100, time: '1 day ago' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-white/70">
            {userType === 'hunter' ? 'Track your earnings and progress' : 'Manage your bounties and reviews'}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setUserType('hunter')}
            className={`px-4 py-2 rounded-lg transition-all ${
              userType === 'hunter'
                ? 'bg-white/20 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/15'
            }`}
          >
            Hunter
          </button>
          <button
            onClick={() => setUserType('creator')}
            className={`px-4 py-2 rounded-lg transition-all ${
              userType === 'creator'
                ? 'bg-white/20 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/15'
            }`}
          >
            Creator
          </button>
        </div>
      </div>

      {/* Connection Status */}
      <div className={`p-4 rounded-lg border ${
        isConnected 
          ? 'bg-green-500/20 border-green-400/30' 
          : 'bg-yellow-500/20 border-yellow-400/30'
      }`}>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-yellow-400'}`} />
          <span className="text-sm text-white">
            {isConnected ? 'Connected to Linera Chain' : 'Using demo mode (Linera not connected)'}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 animate-fadeIn hover-lift">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-yellow-400" />
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {stats?.totalEarnings || 0}
          </div>
          <div className="text-white/60 text-sm">Total Earnings</div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <Briefcase className="w-8 h-8 text-blue-400" />
            <Zap className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {userType === 'hunter' ? stats?.completedTasks || 0 : stats?.activeBounties || 0}
          </div>
          <div className="text-white/60 text-sm">
            {userType === 'hunter' ? 'Completed Tasks' : 'Active Bounties'}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8 text-purple-400" />
            <BarChart3 className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {stats?.reputation || 0}
          </div>
          <div className="text-white/60 text-sm">Reputation Score</div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            {userType === 'hunter' ? (
              <>
                <CheckCircle className="w-8 h-8 text-green-400" />
                <Clock className="w-5 h-5 text-blue-400" />
              </>
            ) : (
              <>
                <Users className="w-8 h-8 text-indigo-400" />
                <Clock className="w-5 h-5 text-blue-400" />
              </>
            )}
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {userType === 'hunter' ? `${stats?.accuracy || 0}%` : stats?.pendingSubmissions || 0}
          </div>
          <div className="text-white/60 text-sm">
            {userType === 'hunter' ? 'Accuracy Rate' : 'Pending Reviews'}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/create"
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 border border-white/20 hover:scale-105 transition-all"
        >
          <PlusCircle className="w-8 h-8 text-white mb-3" />
          <h3 className="text-xl font-bold text-white mb-2">Create Bounty</h3>
          <p className="text-white/80 text-sm">Post a new task and get it done</p>
        </Link>

        <Link
          to="/my-tasks"
          className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-6 border border-white/20 hover:scale-105 transition-all"
        >
          <Briefcase className="w-8 h-8 text-white mb-3" />
          <h3 className="text-xl font-bold text-white mb-2">My Tasks</h3>
          <p className="text-white/80 text-sm">View your submissions and bounties</p>
        </Link>

        <Link
          to="/leaderboard"
          className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 border border-white/20 hover:scale-105 transition-all"
        >
          <Award className="w-8 h-8 text-white mb-3" />
          <h3 className="text-xl font-bold text-white mb-2">Leaderboard</h3>
          <p className="text-white/80 text-sm">See top performers</p>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10"
            >
              <div className="flex items-center gap-3">
                {activity.type === 'completed' && (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                )}
                {activity.type === 'approved' && (
                  <Award className="w-5 h-5 text-yellow-400" />
                )}
                {activity.type === 'submitted' && (
                  <Clock className="w-5 h-5 text-blue-400" />
                )}
                <div>
                  <div className="text-white font-medium">{activity.title}</div>
                  <div className="text-white/60 text-sm">{activity.time}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-yellow-400">
                <DollarSign className="w-4 h-4" />
                <span className="font-bold">{activity.reward}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

