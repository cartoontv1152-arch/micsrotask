use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

// Data structures for the bounty system
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct BountyMetadata {
    pub title: String,
    pub description: String,
    pub reward: u64,
    pub deadline: u64, // Using u64 for timestamp instead of Timestamp
    pub category: String,
    pub creator: String, // Using String for owner instead of Owner
    pub review_mode: ReviewMode,
}

#[derive(Clone, Debug, Deserialize, Serialize)]
pub enum ReviewMode {
    AI,
    Manual,
}

#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Submission {
    pub hunter: String,
    pub content: String,
    pub submission_hash: String,
    pub timestamp: u64,
    pub status: SubmissionStatus,
}

#[derive(Clone, Debug, Deserialize, Serialize)]
pub enum SubmissionStatus {
    Pending,
    Approved,
    Rejected,
    AutoApproved { score: u8 },
}

#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct ValidationResult {
    pub score: u8,
    pub explanation: String,
    pub is_valid: bool,
    pub is_spam: bool,
}

#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct UserProfile {
    pub owner: String,
    pub completed_tasks: u64,
    pub accuracy_score: f64,
    pub reputation: u64,
    pub is_spam: bool,
}

#[derive(Clone, Debug, Deserialize, Serialize, Default)]
pub struct GlobalState {
    pub bounties: BTreeMap<String, BountyMetadata>, // Using String for ChainId
    pub user_profiles: BTreeMap<String, UserProfile>, // Using String for Owner
}

// Minimal contract implementation for compilation
pub struct SkillBountyContract {
    state: GlobalState,
}

impl SkillBountyContract {
    pub fn new() -> Self {
        Self {
            state: GlobalState::default(),
        }
    }

    pub fn create_bounty(
        &mut self,
        metadata: BountyMetadata,
    ) -> Result<String, String> {
        // Generate a simple ID
        let bounty_id = format!("bounty_{}", self.state.bounties.len());
        
        self.state.bounties.insert(bounty_id.clone(), metadata.clone());
        
        if !self.state.user_profiles.contains_key(&metadata.creator) {
            self.state.user_profiles.insert(
                metadata.creator.clone(),
                UserProfile {
                    owner: metadata.creator,
                    completed_tasks: 0,
                    accuracy_score: 0.0,
                    reputation: 0,
                    is_spam: false,
                },
            );
        }
        
        Ok(bounty_id)
    }

    pub fn get_bounties(&self) -> Vec<BountyMetadata> {
        self.state.bounties.values().cloned().collect()
    }
}

// Minimal service implementation for GraphQL queries
pub struct SkillBountyService {
    state: GlobalState,
}

impl SkillBountyService {
    pub fn new() -> Self {
        Self {
            state: GlobalState::default(),
        }
    }

    pub fn handle_query(&self, query: String) -> String {
        match query.as_str() {
            "bounties" => {
                // Return empty array - frontend will use mock data
                serde_json::to_string(&self.get_bounties()).unwrap_or_else(|_| "[]".to_string())
            }
            _ => "Unknown query".to_string(),
        }
    }

    pub fn get_bounties(&self) -> Vec<BountyMetadata> {
        self.state.bounties.values().cloned().collect()
    }

    pub fn get_user_profile(&self, owner: &str) -> Option<UserProfile> {
        self.state.user_profiles.get(owner).cloned()
    }
}
