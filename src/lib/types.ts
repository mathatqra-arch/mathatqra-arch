// User Types
export type UserRole = 'visitor' | 'member' | 'volunteer' | 'lead' | 'hr' | 'admin'
export type Specialization = 'hr' | 'pr' | 'media' | 'marketing' | 'tech'

// Task Types
export type TaskStatus = 'pending' | 'in_progress' | 'done' | 'cancelled'

// Event Types
export type EventStatus = 'planning' | 'upcoming' | 'ongoing' | 'completed' | 'cancelled'

// Post Types
export type PostType = 'announcement' | 'idea_gathering' | 'general'

// Book Types
export type BookStatus = 'reading' | 'finished' | 'wishlist'

// Poll Types
export type PollTarget = 'all' | 'members' | 'volunteers'

// User with relations
export interface UserWithRelations {
  id: string
  email: string
  name: string
  avatar_url: string | null
  role: UserRole
  specialization: Specialization | null
  engagement_score: number
  points: number
  joined_at: Date
  promoted_by: string | null
}

// Role hierarchy for permission checks
export const ROLE_HIERARCHY: Record<UserRole, number> = {
  visitor: 1,
  member: 2,
  volunteer: 3,
  lead: 4,
  hr: 4,
  admin: 5,
}

// Check if user has minimum role
export function hasMinRole(userRole: UserRole, requiredRole: UserRole): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole]
}

// Permission definitions
export const PERMISSIONS = {
  // Public pages
  VIEW_PUBLIC: 'visitor',
  
  // Member features
  VIEW_PROFILE: 'member',
  ADD_BOOKS: 'member',
  RATE_BOOKS: 'member',
  VOTE_POLLS: 'member',
  
  // Volunteer features
  VIEW_DASHBOARD: 'volunteer',
  VIEW_TASKS: 'volunteer',
  VIEW_INTERNAL_POSTS: 'volunteer',
  VIEW_INTERNAL_EVENTS: 'volunteer',
  
  // Lead features
  MANAGE_TEAM: 'lead',
  ASSIGN_TASKS: 'lead',
  CREATE_EVENTS: 'lead',
  CREATE_POSTS: 'lead',
  
  // HR features
  VIEW_EVALUATIONS: 'hr',
  CREATE_EVALUATIONS: 'hr',
  VIEW_HR_REPORTS: 'hr',
  
  // Admin features
  MANAGE_MEMBERS: 'admin',
  MANAGE_CONTENT: 'admin',
  VIEW_ANALYTICS: 'admin',
  DELETE_ANY_CONTENT: 'admin',
} as const
