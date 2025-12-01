import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, DollarSign, Tag, Search, Filter, PlusCircle, TrendingUp, Users, Zap } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { formatDistanceToNow } from 'date-fns'
import { getBounties } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'

const categories = ['All', 'Content', 'Testing', 'Coding', 'Social', 'Research']

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const { isConnected } = useLinera()
  
  // Query real data from Linera or use fallback
  const { data: bounties = [] } = useQuery({
    queryKey: ['bounties', isConnected],
    queryFn: async () => {
      if (isConnected) {
        try {
          const lineraBounties = await getBounties()
          if (lineraBounties && lineraBounties.length > 0) {
            return lineraBounties
          }
        } catch (error) {
          console.error('Error fetching from Linera:', error)
        }
      }
      // Return empty array if no connection or no data
      return []
    },
  })

  const filteredBounties = bounties.filter((bounty) => {
    const matchesCategory = selectedCategory === 'All' || bounty.category === selectedCategory
    const matchesSearch = bounty.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bounty.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          Earn Instantly with Micro-Tasks
        </h1>
        <p className="text-xl text-white/90 mb-8">
          Complete bounties, get paid instantly. All on-chain, all transparent.
        </p>
        <Link
          to="/create"
          className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-white/90 transition-colors"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Create a Bounty
        </Link>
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
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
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

      {/* Bounties Grid */}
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
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-yellow-400">
                <DollarSign className="w-4 h-4 mr-1" />
                <span className="font-bold">{bounty.reward}</span>
              </div>
              <div className="flex items-center text-white/60">
                <Clock className="w-4 h-4 mr-1" />
                <span>{formatDistanceToNow(bounty.deadline, { addSuffix: true })}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20">
              <span className="text-xs text-white/60">
                {bounty.submissions} submission{bounty.submissions !== 1 ? 's' : ''}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredBounties.length === 0 && (
        <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
          <Zap className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <p className="text-white/80 text-lg mb-2">No bounties found</p>
          <p className="text-white/60 mb-6">Be the first to create a bounty and start earning!</p>
          <Link
            to="/create"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Create First Bounty
          </Link>
        </div>
      )}

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8 text-green-400" />
            <div>
              <div className="text-2xl font-bold text-white">$12,450</div>
              <div className="text-white/60 text-sm">Total Paid Out</div>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-blue-400" />
            <div>
              <div className="text-2xl font-bold text-white">1,234</div>
              <div className="text-white/60 text-sm">Active Hunters</div>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-8 h-8 text-yellow-400" />
            <div>
              <div className="text-2xl font-bold text-white">98.5%</div>
              <div className="text-white/60 text-sm">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

