import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { CheckCircle, XCircle, Bot, User } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

export default function ReviewSubmissions() {
  const { id } = useParams()
  const [selectedSubmission, setSelectedSubmission] = useState(null)

  const { data: submissions = [] } = useQuery({
    queryKey: ['submissions', id],
    queryFn: async () => {
      // Mock data - in production, this would query Linera
      return [
        {
          id: '1',
          hunter: '0xabc...',
          content: 'This is a comprehensive blog post about Web3 technologies...',
          score: 92,
          explanation: 'High quality content with good structure and depth.',
          isSpam: false,
          timestamp: new Date(),
        },
        {
          id: '2',
          hunter: '0xdef...',
          content: 'Web3 is the future...',
          score: 45,
          explanation: 'Content is too short and lacks depth.',
          isSpam: true,
          timestamp: new Date(Date.now() - 1800000),
        },
      ]
    },
  })

  const handleApprove = async (submissionId) => {
    // In production, this would call Linera contract
    console.log('Approving submission:', submissionId)
    alert('Submission approved! Reward released.')
  }

  const handleReject = async (submissionId) => {
    // In production, this would call Linera contract
    console.log('Rejecting submission:', submissionId)
    alert('Submission rejected.')
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Review Submissions</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Submissions List */}
        <div className="lg:col-span-1 space-y-4">
          {submissions.map((submission) => (
            <div
              key={submission.id}
              onClick={() => setSelectedSubmission(submission)}
              className={`bg-white/10 backdrop-blur-lg rounded-xl p-4 border cursor-pointer transition-all ${
                selectedSubmission?.id === submission.id
                  ? 'border-white/50 bg-white/15'
                  : 'border-white/20 hover:bg-white/15'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/60">{submission.hunter}</span>
                {submission.isSpam && (
                  <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">
                    SPAM
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-blue-400" />
                <span className="text-lg font-bold text-white">Score: {submission.score}</span>
              </div>
              <p className="text-sm text-white/60 mt-2 line-clamp-2">
                {submission.content}
              </p>
            </div>
          ))}
        </div>

        {/* Submission Detail */}
        <div className="lg:col-span-2">
          {selectedSubmission ? (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white">Submission Details</h2>
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-blue-400" />
                    <span className="text-2xl font-bold text-white">
                      {selectedSubmission.score}/100
                    </span>
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 mb-4">
                  <p className="text-white/80 whitespace-pre-wrap">
                    {selectedSubmission.content}
                  </p>
                </div>
                <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">AI Analysis</h3>
                  <p className="text-blue-200 text-sm">{selectedSubmission.explanation}</p>
                </div>
                {selectedSubmission.isSpam && (
                  <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-4">
                    <p className="text-red-200 text-sm">
                      ⚠️ This submission has been flagged as spam by the AI.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => handleApprove(selectedSubmission.id)}
                  disabled={selectedSubmission.isSpam}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve & Pay
                </button>
                <button
                  onClick={() => handleReject(selectedSubmission.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                >
                  <XCircle className="w-5 h-5" />
                  Reject
                </button>
              </div>

              {selectedSubmission.score > 85 && !selectedSubmission.isSpam && (
                <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-4">
                  <p className="text-green-200 text-sm">
                    ✨ This submission qualifies for auto-approval (score &gt; 85%). You can still review it manually.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
              <User className="w-16 h-16 text-white/40 mx-auto mb-4" />
              <p className="text-white/60">Select a submission to review</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

