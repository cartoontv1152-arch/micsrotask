import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DollarSign, Clock, FileText, Bot, User, Loader } from 'lucide-react'
import { createBounty } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function CreateBounty() {
  const navigate = useNavigate()
  const { isConnected } = useLinera()
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    reward: '',
    deadline: '1',
    category: 'Content',
    reviewMode: 'AI',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const createMutation = useMutation({
    mutationFn: async (data) => {
      if (isConnected) {
        return await createBounty({
          title: data.title,
          description: data.description,
          reward: parseInt(data.reward),
          deadline: new Date(Date.now() + parseInt(data.deadline) * 60000).toISOString(),
          category: data.category,
          reviewMode: data.reviewMode,
        })
      }
      // Fallback for demo mode
      return { id: Date.now().toString(), success: true }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['bounties'])
      navigate('/')
    },
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await createMutation.mutateAsync(formData)
    } catch (error) {
      console.error('Error creating bounty:', error)
      alert('Failed to create bounty. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-white mb-6">Create New Bounty</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white/90 mb-2 font-medium">Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="e.g., Write a blog post about Web3"
            />
          </div>

          <div>
            <label className="block text-white/90 mb-2 font-medium">Description</label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Describe the task in detail..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/90 mb-2 font-medium flex items-center">
                <DollarSign className="w-4 h-4 mr-2" />
                Reward Amount
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.reward}
                onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="50"
              />
            </div>

            <div>
              <label className="block text-white/90 mb-2 font-medium flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                Deadline
              </label>
              <select
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-white/90 mb-2 font-medium flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option value="Content">Content</option>
              <option value="Testing">Testing</option>
              <option value="Coding">Coding</option>
              <option value="Social">Social</option>
              <option value="Research">Research</option>
            </select>
          </div>

          <div>
            <label className="block text-white/90 mb-2 font-medium">Review Mode</label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center p-4 bg-white/10 border border-white/20 rounded-lg cursor-pointer hover:bg-white/15 transition-all">
                <input
                  type="radio"
                  name="reviewMode"
                  value="AI"
                  checked={formData.reviewMode === 'AI'}
                  onChange={(e) => setFormData({ ...formData, reviewMode: e.target.value })}
                  className="mr-3"
                />
                <Bot className="w-5 h-5 mr-2 text-white" />
                <span className="text-white">AI Auto-Review</span>
              </label>
              <label className="flex-1 flex items-center p-4 bg-white/10 border border-white/20 rounded-lg cursor-pointer hover:bg-white/15 transition-all">
                <input
                  type="radio"
                  name="reviewMode"
                  value="Manual"
                  checked={formData.reviewMode === 'Manual'}
                  onChange={(e) => setFormData({ ...formData, reviewMode: e.target.value })}
                  className="mr-3"
                />
                <User className="w-5 h-5 mr-2 text-white" />
                <span className="text-white">Manual Review</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Creating Bounty...
              </>
            ) : (
              'Create Bounty & Deposit Reward'
            )}
          </button>
          
          {!isConnected && (
            <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-lg p-4">
              <p className="text-yellow-200 text-sm">
                ⚠️ Demo Mode: Bounty will be created locally. Connect to Linera for on-chain deployment.
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

