
export enum ScoutLevel {
  ROOKIE = 'Rookie',
  VETERAN = 'Veteran',
  ELITE = 'Elite'
}

export type UserRole = 'USER' | 'ADMIN' | 'MERCHANT';
export type OnboardingType = 'SCOUT' | 'PARTNER';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: UserRole;
  level: ScoutLevel;
  xp: number;
  verifications: number;
  badges: string[];
  bio: string;
}

export interface Business {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  status: 'PENDING' | 'VERIFIED' | 'FLAGGED';
  onboardingType: OnboardingType;
  trustScore: number;
  reliability: number;
  resolutionRate: number;
  scoutConfidence: number;
  responseTime: string;
  avgPrice: number;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  hasVerifiedShield: boolean;
  recentComplaints: Complaint[];
  addedBy?: string;
  isPartner?: boolean; // Explicit flag for paying/verified partners
}

export interface Ticket {
  id: string;
  businessId: string;
  userId: string;
  userName: string;
  issue: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  createdAt: string;
  responseFromBusiness?: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  likes: number;
  comments: number;
  tag?: string;
  businessMentioned?: string;
  timestamp: string;
  vouchCount: number;
  flagCount: number;
}

export interface Complaint {
  id: string;
  scoutName: string;
  issue: string;
  status: 'Resolved' | 'Pending' | 'Flagged';
  date: string;
}

export type Language = 'EN' | 'AR';
