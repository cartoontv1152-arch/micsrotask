// Local storage utilities for bounties and applications
// This simulates on-chain storage until full Linera integration

const BOUNTIES_KEY = 'skillbounty_bounties'
const APPLICATIONS_KEY = 'skillbounty_applications'
const USERS_KEY = 'skillbounty_users'

export const storage = {
  // Bounties
  getBounties: () => {
    try {
      const data = localStorage.getItem(BOUNTIES_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  saveBounty: (bounty) => {
    const bounties = storage.getBounties()
    const newBounty = {
      ...bounty,
      id: bounty.id || Date.now().toString(),
      createdAt: bounty.createdAt || new Date().toISOString(),
      submissions: bounty.submissions || 0,
      status: bounty.status || 'active',
    }
    bounties.push(newBounty)
    localStorage.setItem(BOUNTIES_KEY, JSON.stringify(bounties))
    return newBounty
  },

  updateBounty: (id, updates) => {
    const bounties = storage.getBounties()
    const index = bounties.findIndex(b => b.id === id)
    if (index !== -1) {
      bounties[index] = { ...bounties[index], ...updates }
      localStorage.setItem(BOUNTIES_KEY, JSON.stringify(bounties))
      return bounties[index]
    }
    return null
  },

  getBountyById: (id) => {
    const bounties = storage.getBounties()
    return bounties.find(b => b.id === id) || null
  },

  getBountiesByCreator: (creatorId) => {
    const bounties = storage.getBounties()
    return bounties.filter(b => b.creatorId === creatorId)
  },

  // Applications
  getApplications: (bountyId) => {
    try {
      const data = localStorage.getItem(APPLICATIONS_KEY)
      const all = data ? JSON.parse(data) : []
      return bountyId ? all.filter(a => a.bountyId === bountyId) : all
    } catch {
      return []
    }
  },

  saveApplication: (application) => {
    const applications = storage.getApplications()
    const newApp = {
      ...application,
      id: application.id || Date.now().toString(),
      submittedAt: application.submittedAt || new Date().toISOString(),
      status: application.status || 'pending',
    }
    applications.push(newApp)
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications))
    
    // Update bounty submission count
    const bounty = storage.getBountyById(application.bountyId)
    if (bounty) {
      storage.updateBounty(application.bountyId, {
        submissions: (bounty.submissions || 0) + 1
      })
    }
    
    return newApp
  },

  updateApplication: (id, updates) => {
    const applications = storage.getApplications()
    const index = applications.findIndex(a => a.id === id)
    if (index !== -1) {
      applications[index] = { ...applications[index], ...updates }
      localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications))
      return applications[index]
    }
    return null
  },

  getApplicationsByHunter: (hunterId) => {
    const applications = storage.getApplications()
    return applications.filter(a => a.hunterId === hunterId)
  },
}


