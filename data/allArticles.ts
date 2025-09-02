import type { Article } from '../types/article';
import { articles } from './articles';

export const allArticles: Article[] = articles;

// Re-export the helper functions for backward compatibility
export { getArticlesByCategory, getReviews, getBonuses, getGuides, getNews } from './articles';