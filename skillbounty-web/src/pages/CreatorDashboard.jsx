import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { 
  PlusCircle, DollarSign, Users, Clock, CheckCircle, 
  TrendingUp, BarChart3, FileText, Award, ArrowRight
} from 'lucide-react'
import { getBounties } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'
import { useUser } from '../context/UserContext'

export default function CreatorDashboard() {
  const { isConnected } = useLinera()
  const { userData } = useUser()

  // Query creator's bounties
  const { data: myBounties = [] } = useQuery({
    queryKey: ['creator-bounties', userData?.id, isConnected],
    queryFn: async () => {
      const allBounties = await getBounties()
      return allBounties.filter(b => b.creatorId === userData?.id) || []
    },
  })

  // Calculate stats from bounties
  const { data: stats } = useQuery({
    queryKey: ['creator-stats', myBounties.length],
    queryFn: async () => {
      const { storage } = await import('../utils/storage')
      let pendingReviews = 0
      for (const bounty of myBounties) {
        const apps = storage.getApplications(bounty.id)
        pendingReviews += apps.filter(a => a.status === 'pending').length
      }
      
      return {
        totalBounties: myBounties.length,
        activeBounties: myBounties.filter(b => b.status === 'active' || !b.status).length,
        totalSpent: myBounties.reduce((sum, b) => sum + (b.reward || 0), 0),
        pendingReviews,
      }
    },
    initialData: {
      totalBounties: 0,
      activeBounties: 0,
      totalSpent: 0,
      pendingReviews: 0,
    },
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Creator Dashboard</h1>
          <p className="text-white/70">Welcome back, {userData?.name || 'Creator'}! Manage your bounties and track performance</p>
        </div>
        <Link
          to="/creator/create"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          Create New Bounty
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-purple-400" />
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats?.totalBounties || 0}</div>
          <div className="text-white/60 text-sm">Total Bounties</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-blue-400" />
            <Users className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats?.activeBounties || 0}</div>
          <div className="text-white/60 text-sm">Active Bounties</div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-yellow-400" />
            <BarChart3 className="w-5 h-5 text-orange-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">${stats?.totalSpent || 0}</div>
          <div className="text-white/60 text-sm">Total Spent</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-green-400" />
            <Award className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats?.pendingReviews || 0}</div>
          <div className="text-white/60 text-sm">Pending Reviews</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/creator/create"
          className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift"
        >
          <div className="flex items-center justify-between mb-4">
            <PlusCircle className="w-8 h-8 text-purple-400" />
            <ArrowRight className="w-5 h-5 text-white/60" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Create Bounty</h3>
          <p className="text-white/70">Post a new task and get quality work done</p>
        </Link>

        <Link
          to="/creator/bounties"
          className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift"
        >
          <div className="flex items-center justify-between mb-4">
            <FileText className="w-8 h-8 text-blue-400" />
            <ArrowRight className="w-5 h-5 text-white/60" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">My Bounties</h3>
          <p className="text-white/70 mb-4">Manage all your created bounties</p>
          <div className="text-2xl font-bold text-blue-400">{myBounties.length}</div>
        </Link>
      </div>

      {/* Recent Bounties */}
      {myBounties.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Recent Bounties</h2>
            <Link
              to="/creator/bounties"
              className="text-white/80 hover:text-white text-sm flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {myBounties.slice(0, 3).map((bounty) => (
              <Link
                key={bounty.id}
                to={`/bounty/${bounty.id}`}
                className="block p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">{bounty.title}</div>
                    <div className="text-white/60 text-sm">
                      {bounty.submissions || 0} application{bounty.submissions !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-yellow-400 font-bold">${bounty.reward}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {myBounties.length === 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 text-center">
          <FileText className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No Bounties Yet</h3>
          <p className="text-white/70 mb-6">Create your first bounty to start getting work done!</p>
          <Link
            to="/creator/create"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <PlusCircle className="w-5 h-5" />
            Create First Bounty
          </Link>
        </div>
      )}
    </div>
  )
}
