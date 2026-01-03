
import { Business, Ticket, UserProfile, CommunityPost } from './types';
import { MOCK_BUSINESSES, MOCK_TICKETS, MOCK_POSTS } from './constants';

const KEYS = {
  BUSINESSES: 'thiqa_businesses_db',
  TICKETS: 'thiqa_tickets_db',
  USERS: 'thiqa_users_db',
  POSTS: 'thiqa_posts_db',
  SESSION: 'thiqa_session'
};

export const DB = {
  getBusinesses: (): Business[] => {
    const stored = localStorage.getItem(KEYS.BUSINESSES);
    if (!stored) {
      localStorage.setItem(KEYS.BUSINESSES, JSON.stringify(MOCK_BUSINESSES));
      return MOCK_BUSINESSES;
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse businesses from storage", e);
      return MOCK_BUSINESSES;
    }
  },
  
  saveBusiness: (biz: Business) => {
    const all = DB.getBusinesses();
    const index = all.findIndex(b => b.id === biz.id);
    if (index > -1) all[index] = biz;
    else all.push(biz);
    localStorage.setItem(KEYS.BUSINESSES, JSON.stringify(all));
  },

  getTickets: (): Ticket[] => {
    const stored = localStorage.getItem(KEYS.TICKETS);
    if (!stored) {
      localStorage.setItem(KEYS.TICKETS, JSON.stringify(MOCK_TICKETS));
      return MOCK_TICKETS;
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse tickets from storage", e);
      return MOCK_TICKETS;
    }
  },

  saveTicket: (ticket: Ticket) => {
    const all = DB.getTickets();
    const index = all.findIndex(t => t.id === ticket.id);
    if (index > -1) all[index] = ticket;
    else all.push(ticket);
    localStorage.setItem(KEYS.TICKETS, JSON.stringify(all));
  },

  getPosts: (): CommunityPost[] => {
    const stored = localStorage.getItem(KEYS.POSTS);
    if (!stored) {
      localStorage.setItem(KEYS.POSTS, JSON.stringify(MOCK_POSTS));
      return MOCK_POSTS;
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse posts from storage", e);
      return MOCK_POSTS;
    }
  },

  savePost: (post: CommunityPost) => {
    const all = DB.getPosts();
    const index = all.findIndex(p => p.id === post.id);
    if (index > -1) all[index] = post;
    else all.unshift(post);
    localStorage.setItem(KEYS.POSTS, JSON.stringify(all));
  },

  interactPost: (postId: string, type: 'like' | 'vouch' | 'flag') => {
    const posts = DB.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      if (type === 'like') post.likes += 1;
      if (type === 'vouch') post.vouchCount += 1;
      if (type === 'flag') post.flagCount += 1;
      DB.savePost(post);
    }
  }
};
