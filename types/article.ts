export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: number;
  author: string;
  affiliateLinks: AffiliateLink[];
}

export interface AffiliateLink {
  text: string;
  url: string;
  description?: string;
}

export type Category = 'Reviews' | 'Bonuses' | 'Guides' | 'News';
