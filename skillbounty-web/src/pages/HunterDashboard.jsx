import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useUser } from '../context/UserContext'
import { 
  Briefcase, DollarSign, TrendingUp, Award, Clock, 
  CheckCircle, Target, Zap, BarChart3, Trophy, ArrowRight
} from 'lucide-react'
import { getBounties } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'

export default function HunterDashboard() {
  const { isConnected } = useLinera()
  const { userData } = useUser()

  // Query recent tasks
  const { data: recentTasks = [] } = useQuery({
    queryKey: ['hunter-recent-tasks', userData?.id, isConnected],
    queryFn: async () => {
      const { storage } = await import('../utils/storage')
      const applications = storage.getApplicationsByHunter(userData?.id)
      const bounties = await getBounties()
      
      return applications.map(app => {
        const bounty = bounties.find(b => b.id === app.bountyId)
        return {
          ...app,
          title: bounty?.title || 'Unknown Bounty',
          reward: bounty?.reward || 0,
          bountyId: app.bountyId,
        }
      }).slice(0, 5)
    },
  })

  // Calculate stats from tasks
  const approvedTasks = recentTasks.filter(t => t.status === 'approved' || t.status === 'completed')
  const stats = {
    totalEarnings: approvedTasks.reduce((sum, t) => sum + (t.reward || 0), 0),
    completedTasks: approvedTasks.length,
    pendingSubmissions: recentTasks.filter(t => t.status === 'pending').length,
    reputation: approvedTasks.length * 10,
    accuracy: recentTasks.length > 0 
      ? Math.round((approvedTasks.length / recentTasks.length) * 100) 
      : 0,
  }

  // Query available bounties count
  const { data: availableCount = 0 } = useQuery({
    queryKey: ['available-count', isConnected],
    queryFn: async () => {
      if (isConnected) {
        const bounties = await getBounties()
        return bounties?.length || 0
      }
      return 0
    },
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Hunter Dashboard</h1>
          <p className="text-white/70">Welcome back, {userData?.name || 'Hunter'}! Track your earnings and grow your reputation</p>
        </div>
        <Link
          to="/hunter/available"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition-all"
        >
          <Briefcase className="w-5 h-5" />
          Browse Bounties
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-yellow-400" />
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">${stats?.totalEarnings || 0}</div>
          <div className="text-white/60 text-sm">Total Earnings</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-blue-400" />
            <Target className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats?.completedTasks || 0}</div>
          <div className="text-white/60 text-sm">Completed Tasks</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8 text-purple-400" />
            <BarChart3 className="w-5 h-5 text-pink-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats?.reputation || 0}</div>
          <div className="text-white/60 text-sm">Reputation</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-8 h-8 text-green-400" />
            <Clock className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats?.accuracy || 0}%</div>
          <div className="text-white/60 text-sm">Accuracy Rate</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/hunter/available"
          className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift"
        >
          <div className="flex items-center justify-between mb-4">
            <Briefcase className="w-8 h-8 text-blue-400" />
            <ArrowRight className="w-5 h-5 text-white/60" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Available Tasks</h3>
          <p className="text-white/70 mb-4">Browse {availableCount} available bounties</p>
          <div className="text-2xl font-bold text-blue-400">{availableCount}</div>
        </Link>

        <Link
          to="/hunter/tasks"
          className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift"
        >
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-purple-400" />
            <ArrowRight className="w-5 h-5 text-white/60" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">My Tasks</h3>
          <p className="text-white/70 mb-4">View all your submitted tasks</p>
          <div className="text-2xl font-bold text-purple-400">{recentTasks.length}</div>
        </Link>
      </div>

      {/* Recent Tasks */}
      {recentTasks.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Recent Tasks</h2>
            <Link
              to="/hunter/tasks"
              className="text-white/80 hover:text-white text-sm flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentTasks.slice(0, 3).map((task) => (
              <Link
                key={task.id}
                to={`/bounty/${task.bountyId}`}
                className="block p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">{task.title}</div>
                    <div className="text-white/60 text-sm">{task.status}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-yellow-400 font-bold">${task.reward}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {recentTasks.length === 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 text-center">
          <Target className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No Tasks Yet</h3>
          <p className="text-white/70 mb-6">Start hunting! Browse available bounties and apply to earn rewards.</p>
          <Link
            to="/hunter/available"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Browse Available Tasks
          </Link>
        </div>
      )}
    </div>
  )
}
