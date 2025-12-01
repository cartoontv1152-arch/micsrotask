import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { User, Mail, MapPin, Briefcase, Target, ArrowRight } from 'lucide-react'

export default function Onboard() {
  const { type } = useParams()
  const navigate = useNavigate()
  const { login } = useUser()
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    skills: '',
    bio: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    // Clear error when user types
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.location.trim()) newErrors.location = 'Location is required'
    if (type === 'hunter' && !formData.skills.trim()) {
      newErrors.skills = 'Skills are required for hunters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      const userData = {
        ...formData,
        id: Date.now().toString(),
        joinedAt: new Date().toISOString(),
        type: type
      }
      
      // Save user to storage
      const storedUsers = JSON.parse(localStorage.getItem('skillbounty_users') || '[]')
      storedUsers.push(userData)
      localStorage.setItem('skillbounty_users', JSON.stringify(storedUsers))
      
      login(type, userData)
      
      if (type === 'hunter') {
        navigate('/hunter/dashboard')
      } else {
        navigate('/creator/dashboard')
      }
    }
  }

  const isHunter = type === 'hunter'

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-4 ${
              isHunter 
                ? 'bg-gradient-to-br from-purple-500 to-pink-500' 
                : 'bg-gradient-to-br from-blue-500 to-cyan-500'
            }`}>
              {isHunter ? (
                <Target className="w-8 h-8 text-white" />
              ) : (
                <Briefcase className="w-8 h-8 text-white" />
              )}
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {isHunter ? 'Become a Task Hunter' : 'Become a Bounty Creator'}
            </h1>
            <p className="text-white/70">
              {isHunter 
                ? 'Fill in your details to start hunting tasks and earning rewards'
                : 'Fill in your details to start creating bounties and getting work done'
              }
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white/90 mb-2 font-medium">
                <User className="w-4 h-4 inline mr-2" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border ${
                  errors.name ? 'border-red-400' : 'border-white/20'
                } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-white/90 mb-2 font-medium">
                <Mail className="w-4 h-4 inline mr-2" />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border ${
                  errors.email ? 'border-red-400' : 'border-white/20'
                } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-white/90 mb-2 font-medium">
                <MapPin className="w-4 h-4 inline mr-2" />
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border ${
                  errors.location ? 'border-red-400' : 'border-white/20'
                } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400`}
                placeholder="City, Country"
              />
              {errors.location && <p className="text-red-400 text-sm mt-1">{errors.location}</p>}
            </div>

            {isHunter && (
              <div>
                <label className="block text-white/90 mb-2 font-medium">
                  Skills (comma separated)
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/10 border ${
                    errors.skills ? 'border-red-400' : 'border-white/20'
                  } rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400`}
                  placeholder="JavaScript, Python, Design, Writing"
                />
                {errors.skills && <p className="text-red-400 text-sm mt-1">{errors.skills}</p>}
              </div>
            )}

            <div>
              <label className="block text-white/90 mb-2 font-medium">
                Bio (Optional)
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>

            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold text-white transition-all hover:gap-3 ${
                isHunter
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600'
              }`}
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

