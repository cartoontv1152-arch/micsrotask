// Linera GraphQL service integration
import { storage } from './storage'

const GRAPHQL_URL = 'http://localhost:9001/graphql'

export async function queryLinera(query, variables = {}) {
  try {
    const response = await fetch(GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    })

    if (!response.ok) {
      throw new Error(`GraphQL error: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.errors) {
      console.error('GraphQL errors:', data.errors)
      throw new Error(data.errors[0]?.message || 'GraphQL query failed')
    }

    return data.data
  } catch (error) {
    console.error('Linera query error:', error)
    // Return null on error - will use local storage fallback
    return null
  }
}

// Query bounties from chain (with local storage fallback)
export async function getBounties() {
  try {
    const query = `
      query {
        applications {
          id
          chainId
          bytecodeId
        }
      }
    `
    
    const data = await queryLinera(query)
    
    // If Linera data exists, transform and merge with local storage
    if (data && data.applications) {
      // TODO: Transform Linera data to bounty format
      const lineraBounties = []
      const localBounties = storage.getBounties()
      // Merge and deduplicate
      return [...lineraBounties, ...localBounties]
    }
  } catch (error) {
    console.error('Error fetching from Linera:', error)
  }
  
  // Fallback to local storage
  return storage.getBounties()
}

// Query user profile
export async function getUserProfile(owner) {
  const query = `
    query GetUserProfile($owner: String!) {
      userProfile(owner: $owner) {
        owner
        completedTasks
        accuracyScore
        reputation
        isSpam
      }
    }
  `
  
  const data = await queryLinera(query, { owner })
  return data?.userProfile || null
}

// Create bounty mutation (with local storage fallback)
export async function createBounty(bountyData, creatorId) {
  try {
    const mutation = `
      mutation CreateBounty($title: String!, $description: String!, $reward: Int!, $deadline: String!, $category: String!, $reviewMode: String!) {
        createBounty(
          title: $title
          description: $description
          reward: $reward
          deadline: $deadline
          category: $category
          reviewMode: $reviewMode
        ) {
          id
          chainId
        }
      }
    `
    
    const data = await queryLinera(mutation, bountyData)
    if (data?.createBounty) {
      // Also save locally for immediate visibility
      const localBounty = storage.saveBounty({
        ...bountyData,
        id: data.createBounty.id,
        creatorId,
        chainId: data.createBounty.chainId,
      })
      return localBounty
    }
  } catch (error) {
    console.error('Error creating bounty on-chain:', error)
  }
  
  // Fallback to local storage (will sync to chain when connected)
  const localBounty = storage.saveBounty({
    ...bountyData,
    creatorId,
    reward: parseInt(bountyData.reward),
  })
  return localBounty
}

// Submit work mutation (with local storage fallback)
export async function submitWork(bountyId, content, submissionType, hunterId) {
  try {
    const mutation = `
      mutation SubmitWork($bountyId: String!, $content: String!, $submissionType: String!) {
        submitWork(
          bountyId: $bountyId
          content: $content
          submissionType: $submissionType
        ) {
          success
          submissionId
        }
      }
    `
    
    const data = await queryLinera(mutation, {
      bountyId,
      content,
      submissionType,
    })
    if (data?.submitWork) {
      // Also save locally
      const application = storage.saveApplication({
        bountyId,
        hunterId,
        content,
        submissionType,
        id: data.submitWork.submissionId,
      })
      return { success: true, submissionId: application.id }
    }
  } catch (error) {
    console.error('Error submitting work on-chain:', error)
  }
  
  // Fallback to local storage
  const application = storage.saveApplication({
    bountyId,
    hunterId,
    content,
    submissionType,
  })
  return { success: true, submissionId: application.id }
}

// Approve/reject submission (with local storage fallback)
export async function reviewSubmission(bountyId, hunterId, action) {
  try {
    const mutation = `
      mutation ReviewSubmission($bountyId: String!, $hunterId: String!, $action: String!) {
        reviewSubmission(
          bountyId: $bountyId
          hunterId: $hunterId
          action: $action
        ) {
          success
        }
      }
    `
    
    const data = await queryLinera(mutation, {
      bountyId,
      hunterId,
      action,
    })
    if (data?.reviewSubmission) {
      // Update local storage
      const applications = storage.getApplications(bountyId)
      const app = applications.find(a => a.hunterId === hunterId)
      if (app) {
        storage.updateApplication(app.id, { status: action === 'approve' ? 'approved' : 'rejected' })
      }
      return { success: true }
    }
  } catch (error) {
    console.error('Error reviewing submission on-chain:', error)
  }
  
  // Fallback to local storage
  const applications = storage.getApplications(bountyId)
  const app = applications.find(a => a.hunterId === hunterId)
  if (app) {
    storage.updateApplication(app.id, { status: action === 'approve' ? 'approved' : 'rejected' })
    return { success: true }
  }
  return { success: false }
}

// Check if Linera service is available
export async function checkLineraConnection() {
  try {
    const response = await fetch(GRAPHQL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '{ __typename }' }),
    })
    return response.ok
  } catch {
    return false
  }
}

