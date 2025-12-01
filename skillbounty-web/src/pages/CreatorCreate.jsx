import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DollarSign, Clock, FileText, Bot, User, Loader, ArrowLeft } from 'lucide-react'
import { createBounty } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'
import { useUser } from '../context/UserContext'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

export default function CreatorCreate() {
  const navigate = useNavigate()
  const { isConnected } = useLinera()
  const { userData } = useUser()
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    reward: '',
    deadline: '',
    category: 'Content',
    reviewMode: 'AI',
  })
  const [errors, setErrors] = useState({})

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const bountyData = {
        title: data.title,
        description: data.description,
        reward: parseInt(data.reward),
        deadline: new Date(data.deadline).toISOString(),
        category: data.category,
        reviewMode: data.reviewMode,
      }
      // Always save to local storage, also try on-chain
      const bounty = await createBounty(bountyData, userData?.id)
      if (!bounty) {
        throw new Error('Failed to create bounty')
      }
      return bounty
    },
    onSuccess: (bounty) => {
      queryClient.invalidateQueries(['available-bounties'])
      queryClient.invalidateQueries(['creator-bounties'])
      queryClient.invalidateQueries(['bounties'])
      alert(`✅ Bounty "${bounty.title}" created successfully!`)
      navigate('/creator/dashboard')
    },
    onError: (error) => {
      alert(`❌ Error creating bounty: ${error.message}`)
    },
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.reward || parseFloat(formData.reward) <= 0) newErrors.reward = 'Valid reward is required'
    if (!formData.deadline) newErrors.deadline = 'Deadline is required'
    if (new Date(formData.deadline) <= new Date()) newErrors.deadline = 'Deadline must be in the future'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (validate()) {
      createMutation.mutate(formData)
    }
  }

  const minDate = new Date().toISOString().split('T')[0]

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        to="/creator/dashboard"
        className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Dashboard
      </Link>

      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Create New Bounty</h1>
        <p className="text-white/70">Post a task and get quality work done on-chain</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 space-y-6">
        <div>
          <label className="block text-white/90 mb-2 font-medium">
            <FileText className="w-4 h-4 inline mr-2" />
            Bounty Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-white/10 border ${
              errors.title ? 'border-red-400' : 'border-white/20'
            } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400`}
            placeholder="e.g., Write a blog post about Web3"
          />
          {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-white/90 mb-2 font-medium">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            className={`w-full px-4 py-3 bg-white/10 border ${
              errors.description ? 'border-red-400' : 'border-white/20'
            } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none`}
            placeholder="Describe the task in detail..."
          />
          {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-white/90 mb-2 font-medium">
              <DollarSign className="w-4 h-4 inline mr-2" />
              Reward ($)
            </label>
            <input
              type="number"
              name="reward"
              value={formData.reward}
              onChange={handleChange}
              min="1"
              step="0.01"
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.reward ? 'border-red-400' : 'border-white/20'
              } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400`}
              placeholder="50"
            />
            {errors.reward && <p className="text-red-400 text-sm mt-1">{errors.reward}</p>}
          </div>

          <div>
            <label className="block text-white/90 mb-2 font-medium">
              <Clock className="w-4 h-4 inline mr-2" />
              Deadline
            </label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              min={minDate}
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.deadline ? 'border-red-400' : 'border-white/20'
              } rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-400`}
            />
            {errors.deadline && <p className="text-red-400 text-sm mt-1">{errors.deadline}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-white/90 mb-2 font-medium">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="Content">Content</option>
              <option value="Testing">Testing</option>
              <option value="Coding">Coding</option>
              <option value="Social">Social</option>
              <option value="Research">Research</option>
            </select>
          </div>

          <div>
            <label className="block text-white/90 mb-2 font-medium">
              Review Mode
            </label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center gap-2 p-3 bg-white/10 border border-white/20 rounded-lg cursor-pointer hover:bg-white/15 transition-all">
                <input
                  type="radio"
                  name="reviewMode"
                  value="AI"
                  checked={formData.reviewMode === 'AI'}
                  onChange={handleChange}
                  className="text-purple-400"
                />
                <Bot className="w-5 h-5 text-purple-400" />
                <span className="text-white">AI Auto</span>
              </label>
              <label className="flex-1 flex items-center gap-2 p-3 bg-white/10 border border-white/20 rounded-lg cursor-pointer hover:bg-white/15 transition-all">
                <input
                  type="radio"
                  name="reviewMode"
                  value="Manual"
                  checked={formData.reviewMode === 'Manual'}
                  onChange={handleChange}
                  className="text-purple-400"
                />
                <User className="w-5 h-5 text-blue-400" />
                <span className="text-white">Manual</span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50"
          >
            {createMutation.isPending ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <FileText className="w-5 h-5" />
                Create Bounty
              </>
            )}
          </button>
          <Link
            to="/creator/dashboard"
            className="px-6 py-4 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

