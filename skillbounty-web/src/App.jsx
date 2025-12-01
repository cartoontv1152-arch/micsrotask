import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import PublicRoute from './components/PublicRoute'
import ProtectedRoute from './components/ProtectedRoute'

// Public pages
import Landing from './pages/Landing'
import Onboard from './pages/Onboard'
import SignIn from './pages/SignIn'

// Hunter pages
import HunterDashboard from './pages/HunterDashboard'
import HunterTasks from './pages/HunterTasks'
import HunterAvailable from './pages/HunterAvailable'

// Creator pages
import CreatorDashboard from './pages/CreatorDashboard'
import CreatorCreate from './pages/CreatorCreate'
import CreatorBounties from './pages/CreatorBounties'

// Shared pages
import BountyDetail from './pages/BountyDetail'
import Profile from './pages/Profile'

function App() {
  return (
    <Layout>
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/" 
          element={
            <PublicRoute>
              <Landing />
            </PublicRoute>
          } 
        />
        <Route 
          path="/onboard/:type" 
          element={
            <PublicRoute>
              <Onboard />
            </PublicRoute>
          } 
        />
        <Route 
          path="/signin" 
          element={
            <PublicRoute>
              <SignIn />
            </PublicRoute>
          } 
        />

        {/* Hunter Routes */}
        <Route 
          path="/hunter/dashboard" 
          element={
            <ProtectedRoute requiredType="hunter">
              <HunterDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/hunter/tasks" 
          element={
            <ProtectedRoute requiredType="hunter">
              <HunterTasks />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/hunter/available" 
          element={
            <ProtectedRoute requiredType="hunter">
              <HunterAvailable />
            </ProtectedRoute>
          } 
        />

        {/* Creator Routes */}
        <Route 
          path="/creator/dashboard" 
          element={
            <ProtectedRoute requiredType="creator">
              <CreatorDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/creator/create" 
          element={
            <ProtectedRoute requiredType="creator">
              <CreatorCreate />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/creator/bounties" 
          element={
            <ProtectedRoute requiredType="creator">
              <CreatorBounties />
            </ProtectedRoute>
          } 
        />

        {/* Shared Routes */}
        <Route 
          path="/bounty/:id" 
          element={
            <ProtectedRoute>
              <BountyDetail />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />

        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
