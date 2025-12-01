import { useState, useEffect } from 'react'
import { Trophy, Target, TrendingUp, Shield, Edit2, Save, X, BarChart3, Award, Calendar, DollarSign, CheckCircle } from 'lucide-react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { getUserProfile } from '../utils/linera'
import { useLinera } from '../hooks/useLinera'
import { useUser } from '../context/UserContext'

export default function Profile() {
  const { isConnected } = useLinera()
  const { userData, userType } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    displayName: '',
    bio: '',
    skills: '',
    location: '',
  })

  useEffect(() => {
    if (userData) {
      setEditData({
        displayName: userData.name || '',
        bio: userData.bio || '',
        skills: userData.skills || '',
        location: userData.location || '',
      })
    }
  }, [userData])

  const { data: profile } = useQuery({
    queryKey: ['profile', userData?.id, isConnected],
    queryFn: async () => {
      if (isConnected && userData) {
        // TODO: Get actual owner address from wallet
        const owner = userData.id || '0x0000...0000'
        const lineraProfile = await getUserProfile(owner)
        if (lineraProfile) {
          return {
            ...lineraProfile,
            badges: [],
            milestones: [],
            analytics: {
              tasksThisMonth: 0,
              earningsThisMonth: 0,
              averageCompletionTime: '0h',
              successRate: 0,
              topCategory: 'N/A',
            },
          }
        }
      }
      // Return empty profile - no dummy data
      return {
        address: userData?.id || '0x0000...0000',
        completedTasks: 0,
        accuracyScore: 0,
        reputation: 0,
        rank: 'N/A',
        totalEarnings: 0,
        badges: [],
        milestones: [],
        analytics: {
          tasksThisMonth: 0,
          earningsThisMonth: 0,
          averageCompletionTime: '0h',
          successRate: 0,
          topCategory: 'N/A',
        },
      }
    },
  })

  const handleEdit = () => {
    if (profile) {
      setEditData({
        displayName: profile.displayName || '',
        bio: profile.bio || '',
        skills: profile.skills?.join(', ') || '',
        location: profile.location || '',
      })
    }
    setIsEditing(true)
  }

  const handleSave = () => {
    // In production, this would update on-chain
    setIsEditing(false)
    alert('Profile updated! (On-chain update in production)')
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  if (!profile) return <div className="text-white">Loading...</div>

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-white/70">View and manage your profile</p>
        </div>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {profile.address.slice(2, 4).toUpperCase()}
          </div>
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Display Name</label>
                  <input
                    type="text"
                    value={editData.displayName}
                    onChange={(e) => setEditData({ ...editData, displayName: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="Your display name"
                  />
                </div>
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Bio</label>
                  <textarea
                    rows={3}
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Skills</label>
                    <input
                      type="text"
                      value={editData.skills}
                      onChange={(e) => setEditData({ ...editData, skills: e.target.value })}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                      placeholder="JavaScript, Python, React..."
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Location</label>
                    <input
                      type="text"
                      value={editData.location}
                      onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                      placeholder="City, Country"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-white mb-1">
                  {editData.displayName || profile.address}
                </h2>
                <p className="text-white/60 mb-2">Rank: {profile.rank}</p>
                <p className="text-white/80">{editData.bio || 'No bio yet. Click Edit to add one!'}</p>
                {editData.skills && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {editData.skills.split(',').map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-white/10 rounded-lg text-white text-sm">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 rounded-lg p-4">
            <Target className="w-6 h-6 text-blue-400 mb-2" />
            <div className="text-2xl font-bold text-white">{profile.completedTasks}</div>
            <div className="text-white/60 text-sm">Tasks Completed</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <TrendingUp className="w-6 h-6 text-green-400 mb-2" />
            <div className="text-2xl font-bold text-white">{profile.accuracyScore}%</div>
            <div className="text-white/60 text-sm">Accuracy</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <Trophy className="w-6 h-6 text-yellow-400 mb-2" />
            <div className="text-2xl font-bold text-white">{profile.reputation}</div>
            <div className="text-white/60 text-sm">Reputation</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <DollarSign className="w-6 h-6 text-green-400 mb-2" />
            <div className="text-2xl font-bold text-white">${profile.totalEarnings || 0}</div>
            <div className="text-white/60 text-sm">Total Earnings</div>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold text-white">Analytics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm mb-1">Tasks This Month</div>
            <div className="text-2xl font-bold text-white">{profile.analytics?.tasksThisMonth || 0}</div>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm mb-1">Earnings This Month</div>
            <div className="text-2xl font-bold text-yellow-400">${profile.analytics?.earningsThisMonth || 0}</div>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm mb-1">Avg Completion Time</div>
            <div className="text-2xl font-bold text-white">{profile.analytics?.averageCompletionTime || '0h'}</div>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm mb-1">Success Rate</div>
            <div className="text-2xl font-bold text-green-400">{profile.analytics?.successRate || 0}%</div>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm mb-1">Top Category</div>
            <div className="text-2xl font-bold text-white">{profile.analytics?.topCategory || 'N/A'}</div>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm mb-1">Global Rank</div>
            <div className="text-2xl font-bold text-purple-400">#{profile.rank?.replace('Top ', '').replace('%', '') || 'N/A'}</div>
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Milestones</h2>
        </div>
        <div className="space-y-3">
          {profile.milestones?.map((milestone, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                milestone.achieved
                  ? 'bg-green-500/20 border-green-400/30'
                  : 'bg-white/5 border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {milestone.achieved ? (
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-white/40" />
                  )}
                  <div>
                    <div className="text-white font-medium">{milestone.name}</div>
                    {milestone.date && (
                      <div className="text-white/60 text-sm flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {milestone.date}
                      </div>
                    )}
                  </div>
                </div>
                {milestone.achieved && (
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded text-sm">Achieved</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-6 h-6 text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Achievement Badges</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {profile.badges?.map((badge, index) => (
            <div
              key={index}
              className={`rounded-lg p-4 border-2 text-center transition-all hover:scale-105 ${
                badge.earned
                  ? 'bg-yellow-500/20 border-yellow-400/50'
                  : 'bg-white/5 border-white/10 opacity-50'
              }`}
            >
              <Trophy
                className={`w-10 h-10 mx-auto mb-2 ${
                  badge.earned ? 'text-yellow-400' : 'text-white/40'
                }`}
              />
              <div
                className={`font-semibold mb-1 ${
                  badge.earned ? 'text-white' : 'text-white/40'
                }`}
              >
                {badge.name}
              </div>
              {badge.earned && badge.date && (
                <div className="text-xs text-yellow-300">{badge.date}</div>
              )}
              {badge.earned && !badge.date && (
                <div className="text-xs text-yellow-300">✓ Earned</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
