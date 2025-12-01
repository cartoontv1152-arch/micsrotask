import { BarChart3, TrendingUp, DollarSign, Users, Clock, Target } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

export default function Analytics() {
  const { data: analytics } = useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      return {
        totalRevenue: 125450,
        activeUsers: 1234,
        completedTasks: 3456,
        averageCompletionTime: '4.2h',
        successRate: 98.5,
        topCategory: 'Content',
      }
    },
  })

  const chartData = [
    { month: 'Jan', bounties: 120, earnings: 12000 },
    { month: 'Feb', bounties: 150, earnings: 15000 },
    { month: 'Mar', bounties: 180, earnings: 18000 },
    { month: 'Apr', bounties: 200, earnings: 20000 },
    { month: 'May', bounties: 240, earnings: 24000 },
    { month: 'Jun', bounties: 280, earnings: 28000 },
  ]

  const maxEarnings = Math.max(...chartData.map(d => d.earnings))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Analytics</h1>
        <p className="text-white/70">Marketplace insights and statistics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <DollarSign className="w-8 h-8 text-green-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">${analytics?.totalRevenue?.toLocaleString() || 0}</div>
          <div className="text-white/60 text-sm">Total Revenue</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <Users className="w-8 h-8 text-blue-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">{analytics?.activeUsers?.toLocaleString() || 0}</div>
          <div className="text-white/60 text-sm">Active Users</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <Target className="w-8 h-8 text-purple-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">{analytics?.completedTasks?.toLocaleString() || 0}</div>
          <div className="text-white/60 text-sm">Completed Tasks</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-6 h-6 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Monthly Growth</h2>
          </div>
          <div className="space-y-4">
            {chartData.map((data, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-white/80">{data.month}</span>
                  <span className="text-white font-semibold">${data.earnings.toLocaleString()}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-cyan-400 h-3 rounded-full transition-all"
                    style={{ width: `${(data.earnings / maxEarnings) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <h2 className="text-xl font-bold text-white">Performance Metrics</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-white/80">Success Rate</span>
                <span className="text-white font-semibold">{analytics?.successRate || 0}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-400 to-emerald-400 h-3 rounded-full"
                  style={{ width: `${analytics?.successRate || 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-white/80">Average Completion Time</span>
                <span className="text-white font-semibold">{analytics?.averageCompletionTime || '0h'}</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-400 h-3 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-white/80">Top Category</span>
                <span className="text-white font-semibold">{analytics?.topCategory || 'N/A'}</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-3 rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <h2 className="text-xl font-bold text-white mb-4">Marketplace Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-white font-semibold mb-3">Category Distribution</h3>
            <div className="space-y-2">
              {['Content', 'Testing', 'Coding', 'Social', 'Research'].map((cat, index) => (
                <div key={cat}>
                  <div className="flex justify-between mb-1">
                    <span className="text-white/80 text-sm">{cat}</span>
                    <span className="text-white text-sm">{[45, 25, 15, 10, 5][index]}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full"
                      style={{ width: `${[45, 25, 15, 10, 5][index]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Activity Trends</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <Clock className="w-5 h-5 text-blue-400" />
                <div className="flex-1 ml-3">
                  <div className="text-white text-sm">Peak Activity</div>
                  <div className="text-white/60 text-xs">2:00 PM - 4:00 PM</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <Users className="w-5 h-5 text-green-400" />
                <div className="flex-1 ml-3">
                  <div className="text-white text-sm">New Users Today</div>
                  <div className="text-white/60 text-xs">+23 users</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <Target className="w-5 h-5 text-yellow-400" />
                <div className="flex-1 ml-3">
                  <div className="text-white text-sm">Tasks Completed Today</div>
                  <div className="text-white/60 text-xs">+45 tasks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

