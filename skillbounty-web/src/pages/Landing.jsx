import { useNavigate, Link } from 'react-router-dom'
import { Briefcase, Target, ArrowRight, Zap, Shield, TrendingUp, LogIn, Users, DollarSign, Clock, CheckCircle } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()

  const handleUserTypeSelect = (type) => {
    navigate(`/onboard/${type}`)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header with Sign In */}
      <div className="absolute top-6 right-6">
        <Link
          to="/signin"
          className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all"
        >
          <LogIn className="w-4 h-4" />
          Sign In
        </Link>
      </div>

      {/* Hero Section */}
      <div className="text-center mb-12 animate-fadeIn">
        <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Skill Bounty
        </h1>
        <p className="text-xl text-white/90 mb-2">
          Real-time on-chain marketplace for micro-tasks
        </p>
        <p className="text-lg text-white/70 mb-6">
          Choose your path to start earning or creating opportunities
        </p>
        
        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mt-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">100%</div>
            <div className="text-white/70 text-sm">On-Chain</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">Instant</div>
            <div className="text-white/70 text-sm">Payouts</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">AI</div>
            <div className="text-white/70 text-sm">Validation</div>
          </div>
        </div>
      </div>

      {/* User Type Selection Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full mb-12">
        {/* Task Hunter Card */}
        <div 
          onClick={() => handleUserTypeSelect('hunter')}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-purple-400/50 cursor-pointer transition-all hover:scale-105 hover-lift group"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-6 group-hover:scale-110 transition-transform">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Task Hunter</h2>
          <p className="text-white/80 mb-6 text-lg">
            Complete micro-tasks, earn instantly. Get paid on-chain with AI-powered validation.
          </p>
          <ul className="space-y-3 mb-6 text-white/70">
            <li className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>Instant payouts</span>
            </li>
            <li className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>Build reputation</span>
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              <span>AI validation</span>
            </li>
          </ul>
          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all group-hover:gap-3">
            Start Hunting
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bounty Creator Card */}
        <div 
          onClick={() => handleUserTypeSelect('creator')}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-blue-400/50 cursor-pointer transition-all hover:scale-105 hover-lift group"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl mb-6 group-hover:scale-110 transition-transform">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Bounty Creator</h2>
          <p className="text-white/80 mb-6 text-lg">
            Post tasks, get work done. Manage bounties and pay hunters instantly on-chain.
          </p>
          <ul className="space-y-3 mb-6 text-white/70">
            <li className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>Quick task posting</span>
            </li>
            <li className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>Quality submissions</span>
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              <span>AI-powered review</span>
            </li>
          </ul>
          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all group-hover:gap-3">
            Create Bounties
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-5xl w-full mt-12 mb-12">
        <h2 className="text-3xl font-bold text-white text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">1. Choose Your Role</h3>
            <p className="text-white/70">Sign up as a Creator or Hunter based on your needs</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">2. Create or Apply</h3>
            <p className="text-white/70">Creators post bounties, Hunters apply and complete tasks</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">3. Get Paid</h3>
            <p className="text-white/70">AI validates work, instant payouts on-chain</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-5xl w-full mt-8">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Why Skill Bounty?</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Secure & Transparent</h3>
            </div>
            <p className="text-white/70">All transactions are on-chain, fully transparent and secure</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">Instant Payouts</h3>
            </div>
            <p className="text-white/70">No waiting periods, get paid immediately upon approval</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Build Reputation</h3>
            </div>
            <p className="text-white/70">Earn reputation points and unlock achievements</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold text-white">AI-Powered</h3>
            </div>
            <p className="text-white/70">Smart validation ensures quality work and prevents spam</p>
          </div>
        </div>
      </div>
    </div>
  )
}

