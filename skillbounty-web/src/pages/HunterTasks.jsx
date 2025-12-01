import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useUser } from '../context/UserContext'
import { Clock, DollarSign, CheckCircle, XCircle, Hourglass, FileText } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function HunterTasks() {
  const { userData } = useUser()

  // Query user's tasks from local storage and Linera
  const { data: myTasks = [], isLoading } = useQuery({
    queryKey: ['hunter-tasks', userData?.id],
    queryFn: async () => {
      const { storage } = await import('../utils/storage')
      const applications = storage.getApplicationsByHunter(userData?.id)
      const { getBounties } = await import('../utils/linera')
      const bounties = await getBounties()
      
      // Enrich applications with bounty data
      return applications.map(app => {
        const bounty = bounties.find(b => b.id === app.bountyId)
        return {
          ...app,
          title: bounty?.title || 'Unknown Bounty',
          description: bounty?.description || '',
          reward: bounty?.reward || 0,
        }
      })
    },
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-400" />
      case 'pending':
        return <Hourglass className="w-5 h-5 text-yellow-400" />
      default:
        return <FileText className="w-5 h-5 text-blue-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-300 border-green-400/30'
      case 'rejected':
        return 'bg-red-500/20 text-red-300 border-red-400/30'
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30'
      default:
        return 'bg-blue-500/20 text-blue-300 border-blue-400/30'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">My Tasks</h1>
        <p className="text-white/70">Track all your submitted tasks and their status</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="text-white/60">Loading your tasks...</div>
        </div>
      ) : myTasks.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
          <FileText className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Tasks Yet</h2>
          <p className="text-white/70 mb-6">
            Start hunting! Browse available bounties and apply to earn rewards.
          </p>
          <Link
            to="/hunter/available"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Browse Available Tasks
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myTasks.map((task) => (
            <Link
              key={task.id}
              to={`/bounty/${task.bountyId}`}
              className="block bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {getStatusIcon(task.status)}
                    <h3 className="text-xl font-semibold text-white">{task.title}</h3>
                  </div>
                  <p className="text-white/70 mb-4 line-clamp-2">{task.description}</p>
                  <div className="flex items-center gap-6 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Submitted {formatDistanceToNow(new Date(task.submittedAt), { addSuffix: true })}</span>
                    </div>
                    {task.reviewedAt && (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Reviewed {formatDistanceToNow(new Date(task.reviewedAt), { addSuffix: true })}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <span className={`px-4 py-2 rounded-lg border text-sm font-medium ${getStatusColor(task.status)}`}>
                    {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                  </span>
                  <div className="flex items-center gap-2 text-yellow-400">
                    <DollarSign className="w-5 h-5" />
                    <span className="text-2xl font-bold">{task.reward}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

