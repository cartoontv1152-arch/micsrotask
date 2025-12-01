import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Clock, DollarSign, Tag, Upload, FileText, Link as LinkIcon, Loader, CheckCircle, Code, Users, User, CheckCircle2, XCircle } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { submitWork, reviewSubmission } from '../utils/linera'
import { storage } from '../utils/storage'
import { useLinera } from '../hooks/useLinera'
import { useUser } from '../context/UserContext'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getBounties } from '../utils/linera'
import CodeEditor from '../components/CodeEditor'

export default function BountyDetail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const { isConnected } = useLinera()
  const { userType, userData } = useUser()
  const queryClient = useQueryClient()
  const [submissionType, setSubmissionType] = useState('text')
  const [submissionContent, setSubmissionContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [codeContent, setCodeContent] = useState('')
  const [codeLanguage, setCodeLanguage] = useState('javascript')
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'details')

  const isCreator = userType === 'creator'
  const isHunter = userType === 'hunter'

  // Query bounty data from Linera and local storage
  const { data: bounty, isLoading } = useQuery({
    queryKey: ['bounty', id, isConnected],
    queryFn: async () => {
      const bounties = await getBounties()
      return bounties?.find(b => b.id === id) || null
    },
  })

  // Query applications for this bounty (if creator)
  const { data: applications = [] } = useQuery({
    queryKey: ['bounty-applications', id, isConnected],
    queryFn: async () => {
      if (isCreator) {
        const { storage } = await import('../utils/storage')
        const apps = storage.getApplications(id)
        // Enrich with user data
        return apps.map(app => ({
          ...app,
          hunterName: app.hunterName || 'Anonymous',
        }))
      }
      return []
    },
    enabled: isCreator && !!bounty,
  })

  const submitMutation = useMutation({
    mutationFn: async (data) => {
      return await submitWork(id, data.content, data.type, userData?.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['bounties'])
      queryClient.invalidateQueries(['bounty-applications'])
      queryClient.invalidateQueries(['hunter-tasks'])
      setSubmitted(true)
    },
  })

  const reviewMutation = useMutation({
    mutationFn: async ({ hunterId, action }) => {
      return await reviewSubmission(id, hunterId, action)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['bounty-applications'])
      queryClient.invalidateQueries(['bounty', id])
      queryClient.invalidateQueries(['creator-bounties'])
    },
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isHunter) return
    
    const content = submissionType === 'code' ? codeContent : submissionContent
    if (!content.trim()) {
      alert('Please provide your submission content')
      return
    }
    setIsSubmitting(true)
    try {
      const result = await submitMutation.mutateAsync({
        content: submissionType === 'code' 
          ? `CODE:${codeLanguage}\n${codeContent}` 
          : submissionContent,
        type: submissionType,
      })
      if (result?.success) {
        alert('✅ Application submitted successfully!')
      }
    } catch (error) {
      console.error('Error submitting work:', error)
      alert('Failed to submit work. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReview = async (hunterId, action) => {
    if (confirm(`Are you sure you want to ${action} this submission?`)) {
      try {
        const result = await reviewMutation.mutateAsync({ hunterId, action })
        if (result?.success) {
          alert(`✅ Submission ${action}d successfully!`)
        }
      } catch (error) {
        alert(`❌ Error ${action}ing submission: ${error.message}`)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <Loader className="w-8 h-8 text-white/60 mx-auto animate-spin mb-4" />
        <div className="text-white/60">Loading bounty details...</div>
      </div>
    )
  }

  if (!bounty) {
    return (
      <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
        <FileText className="w-16 h-16 text-white/40 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Bounty Not Found</h2>
        <p className="text-white/70">
          {isConnected 
            ? 'This bounty does not exist or has been removed.'
            : 'Connect to Linera to view bounties.'
          }
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Bounty Info */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-5 h-5 text-yellow-400" />
              <span className="text-sm bg-white/20 px-3 py-1 rounded text-white">
                {bounty.category}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-4">{bounty.title}</h1>
            <p className="text-white/80 mb-6">{bounty.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center text-yellow-400 mb-2">
              <DollarSign className="w-5 h-5 mr-2" />
              <span className="text-2xl font-bold">{bounty.reward}</span>
            </div>
            <p className="text-white/60 text-sm">Reward</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center text-white mb-2">
              <Clock className="w-5 h-5 mr-2" />
              <span className="text-lg font-semibold">
                {formatDistanceToNow(new Date(bounty.deadline), { addSuffix: true })}
              </span>
            </div>
            <p className="text-white/60 text-sm">Time Remaining</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center text-white mb-2">
              <Users className="w-5 h-5 mr-2" />
              <span className="text-2xl font-bold">{bounty.submissions || applications.length || 0}</span>
            </div>
            <p className="text-white/60 text-sm">Applications</p>
          </div>
        </div>

        {bounty.reviewMode === 'AI' && (
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
            <p className="text-blue-200 text-sm">
              🤖 This bounty uses AI auto-review. High-quality submissions (score &gt; 85%) will be automatically approved and paid.
            </p>
          </div>
        )}
      </div>

      {/* Tabs for Creator */}
      {isCreator && (
        <div className="flex gap-2 border-b border-white/20">
          {['details', 'applications'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium transition-all ${
                activeTab === tab
                  ? 'text-white border-b-2 border-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      )}

      {/* Applications Tab (Creator View) */}
      {isCreator && activeTab === 'applications' && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">Applications ({applications.length})</h2>
          
          {applications.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-white/40 mx-auto mb-4" />
              <p className="text-white/70">No applications yet. Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => {
                // Get hunter user data from storage
                let hunterName = 'Anonymous'
                try {
                  const users = JSON.parse(localStorage.getItem('skillbounty_users') || '[]')
                  const hunterData = users.find(u => u.id === app.hunterId)
                  hunterName = hunterData?.name || 'Anonymous'
                } catch (e) {
                  console.error('Error loading user data:', e)
                }
                
                return (
                  <div
                    key={app.id}
                    className="bg-white/5 rounded-lg p-6 border border-white/10"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-white font-semibold">{hunterName}</div>
                          <div className="text-white/60 text-sm">
                            Applied {formatDistanceToNow(new Date(app.submittedAt), { addSuffix: true })}
                          </div>
                        </div>
                      </div>
                      {app.status && (
                        <span className={`px-3 py-1 rounded text-sm ${
                          app.status === 'approved' ? 'bg-green-500/20 text-green-300' :
                          app.status === 'rejected' ? 'bg-red-500/20 text-red-300' :
                          'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {app.status}
                        </span>
                      )}
                    </div>
                    
                    <div className="bg-white/5 rounded p-4 mb-4">
                      <pre className="text-white/80 text-sm whitespace-pre-wrap">{app.content}</pre>
                    </div>

                    {app.status === 'pending' && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleReview(app.hunterId, 'approve')}
                          disabled={reviewMutation.isPending}
                          className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-300 rounded-lg hover:bg-green-500/30 transition-all disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleReview(app.hunterId, 'reject')}
                          disabled={reviewMutation.isPending}
                          className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-all disabled:opacity-50"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Submission Form (Hunter View) */}
      {isHunter && activeTab === 'details' && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">Apply to This Bounty</h2>
          
          {submitted ? (
            <div className="w-full py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-semibold rounded-lg flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Application Submitted! {bounty.reviewMode === 'AI' && 'AI is validating your work...'}
            </div>
          ) : (
            <>
              <div className="flex gap-2 mb-6 flex-wrap">
                {['text', 'code', 'file', 'link'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSubmissionType(type)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      submissionType === type
                        ? 'bg-white/20 text-white scale-105'
                        : 'bg-white/10 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {type === 'text' && <FileText className="w-4 h-4 inline mr-2" />}
                    {type === 'code' && <Code className="w-4 h-4 inline mr-2" />}
                    {type === 'file' && <Upload className="w-4 h-4 inline mr-2" />}
                    {type === 'link' && <LinkIcon className="w-4 h-4 inline mr-2" />}
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {submissionType === 'text' && (
                  <textarea
                    required
                    rows={8}
                    value={submissionContent}
                    onChange={(e) => setSubmissionContent(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="Enter your submission here..."
                  />
                )}

                {submissionType === 'code' && (
                  <CodeEditor
                    value={codeContent}
                    onChange={(code) => {
                      setCodeContent(code)
                      setSubmissionContent(`CODE:${codeLanguage}\n${code}`)
                    }}
                    onSubmit={(code, lang) => {
                      setCodeContent(code)
                      setCodeLanguage(lang)
                      handleSubmit({ preventDefault: () => {} })
                    }}
                  />
                )}

                {submissionType === 'file' && (
                  <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-white/60 mx-auto mb-4" />
                    <input
                      type="file"
                      required
                      className="hidden"
                      id="file-upload"
                      onChange={(e) => {
                        const file = e.target.files[0]
                        if (file) {
                          setSubmissionContent(file.name)
                        }
                      }}
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer text-white/80 hover:text-white"
                    >
                      Click to upload or drag and drop
                    </label>
                    {submissionContent && (
                      <p className="text-white/60 mt-2">{submissionContent}</p>
                    )}
                  </div>
                )}

                {submissionType === 'link' && (
                  <input
                    type="url"
                    required
                    value={submissionContent}
                    onChange={(e) => setSubmissionContent(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="https://example.com/your-work"
                  />
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-semibold rounded-lg hover:from-green-500 hover:to-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Apply to Bounty'
                  )}
                </button>
                
                {!isConnected && (
                  <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-lg p-4">
                    <p className="text-yellow-200 text-sm">
                      ⚠️ Demo Mode: Application saved locally. Connect to Linera for on-chain submission.
                    </p>
                  </div>
                )}
              </form>
            </>
          )}
        </div>
      )}
    </div>
  )
}
