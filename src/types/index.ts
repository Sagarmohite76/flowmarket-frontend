export interface WorkflowCardProps {
  isPlaceholder?: boolean;
  placeholderText?: string;
  title?: string;
  description?: string;
  rating?: number;
  category?: string;
  downloads?: string;
  views?: string;
  authorName?: string;
  authorInitials?: string;
  price?: string;
  bannerColor?: 'purple' | 'green' | 'red' | 'blue' | 'orange' | 'cyan';
  isVerified?: boolean;
  isPremium?: boolean;
  lastUpdated?: string;
}

export interface TrendingItem {
  id: string;
  index: string;
  title: string;
  category: string;
  downloads: string;
  growth: string;
  authorName: string;
  authorAvatar: string;
  iconName: 'share' | 'mail';
  iconBg: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  count: string;
  iconName: 'bot' | 'message' | 'crm' | 'marketing';
  iconBg: string;
  hoverBorder: string;
}

export interface CollectionItem {
  name: string;
  iconName: 'bot' | 'flame' | 'rocket' | 'gem' | 'sparkles' | 'building' | 'target' | 'zap';
  count: string;
  gradient: string;
  iconBg: string;
  description: string;
}

export interface CreatorItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  workflows: string;
  followers: string;
  roleColorClass: string;
  avatarBorderClass: string;
  avatarRingClass: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
  iconName: 'check' | 'branch' | 'shield' | 'star' | 'user' | 'chart' | 'download' | 'sparkles';
}

export interface BenefitItem {
  title: string;
  desc: string;
  iconName: 'globe' | 'star' | 'users' | 'chart' | 'download' | 'dollar' | 'shield' | 'trophy';
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  review: string;
}
