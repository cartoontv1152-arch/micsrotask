import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useUser } from '../context/UserContext'
import { Clock, DollarSign, Users, CheckCircle, XCircle, Eye, FileText } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { getBounties } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'

export default function CreatorBounties() {
  const { userData } = useUser()
  const { isConnected } = useLinera()

  // Query creator's bounties from Linera and local storage
  const { data: bounties = [], isLoading, refetch } = useQuery({
    queryKey: ['creator-bounties', userData?.id, isConnected],
    queryFn: async () => {
      const allBounties = await getBounties()
      // Filter bounties created by this user
      return allBounties.filter(b => b.creatorId === userData?.id) || []
    },
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-300 border-green-400/30'
      case 'completed':
        return 'bg-blue-500/20 text-blue-300 border-blue-400/30'
      case 'closed':
        return 'bg-gray-500/20 text-gray-300 border-gray-400/30'
      default:
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">My Bounties</h1>
          <p className="text-white/70">Manage all your created bounties ({bounties.length} total)</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all"
            title="Refresh bounties"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <Link
            to="/creator/create"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <FileText className="w-5 h-5" />
            Create New Bounty
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="text-white/60">Loading your bounties...</div>
        </div>
      ) : bounties.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
          <FileText className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Bounties Yet</h2>
          <p className="text-white/70 mb-6">
            Create your first bounty to start getting work done!
          </p>
          <Link
            to="/creator/create"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <FileText className="w-5 h-5" />
            Create First Bounty
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bounties.map((bounty) => (
            <div
              key={bounty.id}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-semibold text-white">{bounty.title}</h3>
                    <span className={`px-3 py-1 rounded-lg border text-sm font-medium ${getStatusColor(bounty.status || 'active')}`}>
                      {bounty.status || 'active'}
                    </span>
                  </div>
                  <p className="text-white/70 mb-4 line-clamp-2">{bounty.description}</p>
                  <div className="flex items-center gap-6 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Deadline: {formatDistanceToNow(new Date(bounty.deadline), { addSuffix: true })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{bounty.submissions || 0} application{bounty.submissions !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-yellow-400 font-bold">${bounty.reward}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    to={`/bounty/${bounty.id}`}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </Link>
                  {bounty.submissions > 0 && (
                    <Link
                      to={`/bounty/${bounty.id}?tab=applications`}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-all"
                    >
                      <Users className="w-4 h-4" />
                      Review ({bounty.submissions})
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

