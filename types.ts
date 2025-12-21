
export enum ScoutLevel {
  ROOKIE = 'Rookie',
  VETERAN = 'Veteran',
  ELITE = 'Elite'
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  email: string;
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
}

export interface Complaint {
  id: string;
  scoutName: string;
  issue: string;
  status: 'Resolved' | 'Pending' | 'Flagged';
  date: string;
}

export type Language = 'EN' | 'AR';
