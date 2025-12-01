import { Link } from 'react-router-dom'
import { CheckCircle, Clock, XCircle, DollarSign } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

export default function MyTasks() {
  const { data: tasks = [] } = useQuery({
    queryKey: ['my-tasks'],
    queryFn: async () => {
      // Mock data - in production, this would query Linera
      return [
        {
          id: '1',
          title: 'Write a blog post about Web3',
          status: 'completed',
          reward: 50,
          completedAt: new Date(),
        },
        {
          id: '2',
          title: 'Test our new API endpoint',
          status: 'pending',
          reward: 75,
          submittedAt: new Date(Date.now() - 3600000),
        },
        {
          id: '3',
          title: 'Build a React component',
          status: 'rejected',
          reward: 100,
          rejectedAt: new Date(Date.now() - 7200000),
        },
      ]
    },
  })

  const stats = {
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    rejected: tasks.filter(t => t.status === 'rejected').length,
    totalEarnings: tasks
      .filter(t => t.status === 'completed')
      .reduce((sum, t) => sum + t.reward, 0),
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-300 border-green-400/30'
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30'
      case 'rejected':
        return 'bg-red-500/20 text-red-300 border-red-400/30'
      default:
        return ''
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">My Tasks</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-3xl font-bold text-white mb-2">{stats.completed}</div>
          <div className="text-white/60">Completed</div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-3xl font-bold text-white mb-2">{stats.pending}</div>
          <div className="text-white/60">Pending</div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="text-3xl font-bold text-white mb-2">{stats.rejected}</div>
          <div className="text-white/60">Rejected</div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center text-yellow-400 mb-2">
            <DollarSign className="w-6 h-6 mr-2" />
            <span className="text-3xl font-bold">{stats.totalEarnings}</span>
          </div>
          <div className="text-white/60">Total Earnings</div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <Link
            key={task.id}
            to={`/bounty/${task.id}`}
            className="block bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {getStatusIcon(task.status)}
                  <h3 className="text-xl font-semibold text-white">{task.title}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-white/60">
                  <span className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {task.reward}
                  </span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(task.status)}`}>
                {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20">
          <p className="text-white/60 text-lg">No tasks yet. Start hunting bounties!</p>
          <Link
            to="/"
            className="inline-block mt-4 px-6 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all"
          >
            Browse Bounties
          </Link>
        </div>
      )}
    </div>
  )
}

