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
