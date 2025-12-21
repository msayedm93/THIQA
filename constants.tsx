
import { Business, ScoutLevel, UserProfile, CommunityPost, Ticket } from './types';

export const MOCK_USER: UserProfile = {
  id: 'u-1',
  name: 'Ahmed K.',
  email: 'ahmed@thiqa.ai',
  avatar: 'https://picsum.photos/seed/scout1/200',
  level: ScoutLevel.VETERAN,
  xp: 4500,
  verifications: 124,
  badges: ['Early Adopter', 'Master Scout', 'Truth Seeker'],
  bio: 'Passionate about consumer rights and high-quality services in Cairo.'
};

export const MOCK_POSTS: CommunityPost[] = [
  {
    id: 'p-1',
    userId: 'u-2',
    userName: 'Layla S.',
    userAvatar: 'https://picsum.photos/seed/layla/100',
    content: 'Just had my car fixed at Cairo Elite Mechanics. The price transparency is real! They showed me the AI-verified price range before starting.',
    likes: 24,
    comments: 5,
    tag: 'Automotive',
    businessMentioned: 'Cairo Elite Mechanics',
    timestamp: '2 hours ago'
  },
  {
    id: 'p-2',
    userId: 'u-3',
    userName: 'Ziad_Dev',
    userAvatar: 'https://picsum.photos/seed/ziad/100',
    content: 'Watch out for QuickFix Electronics. They attempted to overcharge for a simple capacitor replacement. Use the Thiqa Price Check!',
    likes: 89,
    comments: 12,
    tag: 'Warning',
    businessMentioned: 'QuickFix Electronics',
    timestamp: '5 hours ago'
  }
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 't-1',
    businessId: 'biz-1',
    userId: 'u-4',
    userName: 'Omar G.',
    issue: 'Delay in delivery of medical report.',
    status: 'In Progress',
    createdAt: '2024-05-20',
    responseFromBusiness: 'We are processing the labs as we speak. Expected in 2 hours.'
  }
];

export const MOCK_BUSINESSES: Business[] = [
  {
    id: 'biz-1',
    name: 'Cairo Elite Mechanics',
    nameAr: 'نخبة ميكانيكا القاهرة',
    category: 'Automotive',
    categoryAr: 'سيارات',
    trustScore: 94,
    reliability: 96,
    resolutionRate: 88,
    scoutConfidence: 92,
    responseTime: '15 mins',
    avgPrice: 1200,
    location: { lat: 30.0444, lng: 31.2357, address: 'Downtown, Cairo' },
    hasVerifiedShield: true,
    recentComplaints: [{ id: 'c1', scoutName: 'Sarah M.', issue: 'Part delay', status: 'Resolved', date: '2024-05-10' }]
  },
  {
    id: 'biz-2',
    name: 'QuickFix Electronics',
    nameAr: 'كويك فيكس للإلكترونيات',
    category: 'Repair',
    categoryAr: 'إصلاحات',
    trustScore: 72,
    reliability: 68,
    resolutionRate: 45,
    scoutConfidence: 55,
    responseTime: '2 hours',
    avgPrice: 450,
    location: { lat: 30.0501, lng: 31.2400, address: 'Zamalek, Cairo' },
    hasVerifiedShield: false,
    recentComplaints: [{ id: 'c2', scoutName: 'Omar G.', issue: 'Overcharging', status: 'Pending', date: '2024-05-12' }]
  }
];

export const TRANSLATIONS = {
  EN: {
    home: "Home",
    lab: "Review Lab",
    game: "Audit Game",
    community: "Community",
    profile: "Profile",
    b2b: "For Business",
    searchPlaceholder: "Search for clinics, mechanics, services...",
    trustHeatmap: "Trust Heatmap",
    verifiedShield: "Verified Shield",
    reliability: "Reliability",
    resolution: "Resolution Rate",
    confidence: "Scout Confidence",
    response: "Response Speed",
    avgPrice: "Avg Price",
    reviewLab: "Review Lab",
    auditGame: "Audit Game",
    leaderboard: "Leaderboard",
    uploadProof: "Upload Proof",
    vote: "Binary Vote",
    submit: "Submit Verification",
    reliable: "Reliable",
    risky: "Risky",
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
    registerBiz: "Register Business",
    intel: "Scout Intel",
    tickets: "Resolution Center",
    postIntel: "Post Scout Intel",
    confirmClose: "Confirm Resolution",
    businessPortal: "Merchant Portal",
    biometric: "Secure Access Required",
    email: "Email Address",
    password: "Password",
    name: "Full Name",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    themeToggle: "Toggle Theme"
  },
  AR: {
    home: "الرئيسية",
    lab: "معمل المراجعة",
    game: "لعبة التدقيق",
    community: "المجتمع",
    profile: "الملف الشخصي",
    b2b: "للأعمال",
    searchPlaceholder: "ابحث عن عيادات، ميكانيكيين، خدمات...",
    trustHeatmap: "خريطة الثقة",
    verifiedShield: "درع التوثيق",
    reliability: "الموثوقية",
    resolution: "معدل الحل",
    confidence: "ثقة الكشافين",
    response: "سرعة الاستجابة",
    avgPrice: "متوسط السعر",
    reviewLab: "معمل المراجعة",
    auditGame: "لعبة التدقيق",
    leaderboard: "لوحة المتصدرين",
    uploadProof: "رفع الإثبات",
    vote: "تصويت ثنائي",
    submit: "إرسال التوثيق",
    reliable: "موثوق",
    risky: "مخاطرة",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    registerBiz: "تسجيل عمل تجاري",
    intel: "معلومات الكشافة",
    tickets: "مركز حل النزاعات",
    postIntel: "نشر معلومة كشفية",
    confirmClose: "تأكيد الحل",
    businessPortal: "بوابة التاجر",
    biometric: "مطلوب دخول آمن",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    name: "الاسم الكامل",
    noAccount: "ليس لديك حساب؟",
    hasAccount: "لديك حساب بالفعل؟",
    themeToggle: "تغيير السمة"
  }
};
