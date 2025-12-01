import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, PlusCircle, Briefcase, User, Menu, X, LogOut, Target } from 'lucide-react'
import { useState } from 'react'
import { useLinera } from '../hooks/useLinera'
import { useUser } from '../context/UserContext'

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isConnected } = useLinera()
  const { userType, userData, logout } = useUser()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Different nav items based on user type
  const getNavItems = () => {
    if (!userType) return []
    
    if (userType === 'hunter') {
      return [
        { path: '/hunter/dashboard', label: 'Dashboard', icon: Home },
        { path: '/hunter/tasks', label: 'My Tasks', icon: Target },
        { path: '/hunter/available', label: 'Available Tasks', icon: Briefcase },
        { path: '/profile', label: 'Profile', icon: User },
      ]
    } else {
      return [
        { path: '/creator/dashboard', label: 'Dashboard', icon: Home },
        { path: '/creator/create', label: 'Create Bounty', icon: PlusCircle },
        { path: '/creator/bounties', label: 'My Bounties', icon: Briefcase },
        { path: '/profile', label: 'Profile', icon: User },
      ]
    }
  }

  const navItems = getNavItems()

  // Don't show nav on landing/onboard pages
  const showNav = userType && userData && !location.pathname.startsWith('/onboard')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800">
      {showNav && (
        <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to={userType === 'hunter' ? '/hunter/dashboard' : '/creator/dashboard'} className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">$</span>
                </div>
                <span className="text-white font-bold text-xl">Skill Bounty</span>
                <div className={`ml-2 w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-yellow-400'}`} title={isConnected ? 'Connected to Linera' : 'Demo Mode'} />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20">
              <div className="px-4 py-2 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileMenuOpen(false)
                  }}
                  className="flex items-center space-x-2 px-4 py-3 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-all w-full"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </nav>
      )}

      <main className={showNav ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" : ""}>
        {children}
      </main>
    </div>
  )
}
