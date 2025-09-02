import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import ArticleSorter, { SortOption } from '../components/ArticleSorter';
import { allArticles } from '../data/allArticles';
import type { Article } from '../types/article';
import { useLanguage } from '../contexts/LanguageContext';

const categoryNames: Record<string, string> = {
  'reviews': 'Reviews',
  'bonuses': 'Bonuses',
  'guides': 'Guides',
  'news': 'News'
};

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [articlesToShow, setArticlesToShow] = useState(6);
  useLanguage();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Reset articles to show when category changes
    setArticlesToShow(6);
  }, [category]);

  const sortArticles = (articles: Article[], sort: SortOption): Article[] => {
    const sorted = [...articles];
    
    switch (sort) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
      case 'title-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'title-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      case 'read-time-asc':
        return sorted.sort((a, b) => a.readTime - b.readTime);
      case 'read-time-desc':
        return sorted.sort((a, b) => b.readTime - a.readTime);
      default:
        return sorted;
    }
  };

  const handleLoadMore = () => {
    setArticlesToShow(prev => Math.min(prev + 6, categoryArticles.length));
  };
  
  const handleLoadLess = () => {
    setArticlesToShow(6);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!category || !categoryNames[category]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Category Not Found</h1>
          <p className="text-gray-400">The requested category does not exist.</p>
        </div>
      </div>
    );
  }

  // Filter out any invalid articles first
  const validArticles = allArticles.filter(article => 
    article && 
    article.id && 
    article.title && 
    article.category && 
    article.image
  );
  
  const categoryArticles = validArticles.filter(
    article => article.category === categoryNames[category]
  );

  const sortedCategoryArticles = sortArticles(categoryArticles, sortOption);
  const displayedArticles = sortedCategoryArticles.slice(0, articlesToShow);

  const categoryName = categoryNames[category];

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
          <div className="text-center lg:text-left mb-6 lg:mb-0">
            <h1 className="text-4xl font-bold text-white mb-4">{categoryName}</h1>
            <p className="text-gray-400 max-w-2xl">
              {category === 'reviews' && 'Honest reviews and detailed analysis of the best online casinos, bonuses, and gaming platforms.'}
              {category === 'bonuses' && 'Expert tips and insights for maximizing bonuses and promotions.'}
              {category === 'guides' && 'Comprehensive guides and how‑tos to help you learn games and play responsibly.'}
              {category === 'news' && 'Latest updates and developments from the gambling industry.'}
            </p>
            <div className="mt-6">
              <span className="inline-block px-4 py-2 bg-red-600 text-white rounded-full text-sm font-medium">
                {categoryArticles.length} Articles
              </span>
            </div>
          </div>
          <ArticleSorter currentSort={sortOption} onSortChange={setSortOption} />
        </div>

        {/* Articles Grid */}
        {displayedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-white mb-4">No Articles Found</h2>
            <p className="text-gray-400">We're working on adding more content to this category. Check back soon!</p>
          </div>
        )}

        {/* Load More Button */}
        {articlesToShow < categoryArticles.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              className="group flex items-center space-x-3 px-6 py-4 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 hover:from-red-900/50 hover:via-red-800/50 hover:to-red-900/50 border-2 border-gray-600 hover:border-red-500 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/25 transform hover:scale-105"
            >
              <div className="flex items-center space-x-2">
                <div className="text-red-400 group-hover:text-yellow-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <span className="text-sm font-semibold">Load More</span>
              </div>
            </button>
          </div>
        )}
        
        {/* Load Less Button */}
        {articlesToShow >= categoryArticles.length && categoryArticles.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadLess}
              className="group flex items-center space-x-3 px-6 py-4 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 hover:from-red-900/50 hover:via-red-800/50 hover:to-red-900/50 border-2 border-gray-600 hover:border-red-500 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/25 transform hover:scale-105"
            >
              <div className="flex items-center space-x-2">
                <div className="text-red-400 group-hover:text-yellow-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </div>
                <span className="text-sm font-semibold">Load Less</span>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
