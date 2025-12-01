import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Search, Filter, Tag, DollarSign, Clock, Users, Zap, RefreshCw } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { getBounties } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'

const categories = ['All', 'Content', 'Testing', 'Coding', 'Social', 'Research']

export default function HunterAvailable() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const { isConnected } = useLinera()

  // Query available bounties from Linera and local storage
  const { data: bounties = [], isLoading, refetch } = useQuery({
    queryKey: ['available-bounties', isConnected],
    queryFn: async () => {
      const allBounties = await getBounties()
      // Filter only active bounties
      return allBounties.filter(b => b.status === 'active' || !b.status) || []
    },
  })

  const filteredBounties = bounties.filter((bounty) => {
    const matchesCategory = selectedCategory === 'All' || bounty.category === selectedCategory
    const matchesSearch = bounty.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bounty.description?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Available Tasks</h1>
          <p className="text-white/70">Browse and apply to bounties to start earning ({bounties.length} available)</p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all"
          title="Refresh bounties"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
            <input
              type="text"
              placeholder="Search bounties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter className="text-white/60 w-5 h-5" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="text-white/60">Loading available bounties...</div>
        </div>
      ) : filteredBounties.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
          <Zap className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Bounties Available</h2>
          <p className="text-white/70">
            {isConnected 
              ? 'No bounties have been created yet. Check back soon!'
              : 'Connect to Linera to see available bounties.'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBounties.map((bounty, index) => (
            <Link
              key={bounty.id}
              to={`/bounty/${bounty.id}`}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 cursor-pointer animate-fadeIn hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <Tag className="w-5 h-5 text-yellow-400" />
                <span className="text-xs bg-white/20 px-2 py-1 rounded text-white">
                  {bounty.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{bounty.title}</h3>
              <p className="text-white/80 text-sm mb-4 line-clamp-2">{bounty.description}</p>
              <div className="flex items-center justify-between text-sm mb-4">
                <div className="flex items-center text-yellow-400">
                  <DollarSign className="w-4 h-4 mr-1" />
                  <span className="font-bold">{bounty.reward}</span>
                </div>
                <div className="flex items-center text-white/60">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{formatDistanceToNow(new Date(bounty.deadline), { addSuffix: true })}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/20 flex items-center justify-between">
                <div className="flex items-center text-white/60 text-xs">
                  <Users className="w-4 h-4 mr-1" />
                  <span>{bounty.submissions || 0} application{bounty.submissions !== 1 ? 's' : ''}</span>
                </div>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                  Apply Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

