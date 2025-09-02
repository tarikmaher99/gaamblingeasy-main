import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Article } from '../types/article';
import { useLanguage } from '../contexts/LanguageContext';

interface ArticleCardProps {
  article: Article;
  isRelatedArticle?: boolean;
}

export default function ArticleCard({ article, isRelatedArticle = false }: ArticleCardProps) {
  const { currentLanguage } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Safety check to ensure article has all required properties
  if (!article || !article.title || !article.excerpt || !article.category || !article.tags) {
    return null; // Don't render anything if article is invalid
  }

  // Translations removed; use original article fields
  const title = article.title;
  const excerpt = article.excerpt;
  const category = article.category;
  const tags = article.tags;

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-700 hover:border-red-500/50 flex flex-col h-full min-h-[500px]">
      <div className="relative">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-red-600 text-white">
            {category}
          </Badge>
        </div>
      </div>
      
      <div className="p-6 flex flex-col h-full">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 hover:text-red-400 transition-colors">
          <Link to={`/article/${article.slug}`} onClick={scrollToTop}>
            {title}
          </Link>
        </h3>
        
        <p className="text-gray-400 mb-6 line-clamp-3">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{article.readTime} min read</span>
            </div>
          </div>
        </div>
        
        <div className="mt-auto space-y-3 min-h-[120px] flex flex-col justify-end">
          {isRelatedArticle ? (
            // Related articles: vertical stack layout
            <>
              <div className="space-y-2">
                {tags.slice(0, 2).map((tag) => (
                  <div key={tag} className="flex">
                    <Badge variant="outline" className="text-sm px-3 py-1 border-gray-600 text-gray-300 hover:text-white hover:border-red-500 transition-colors">
                      {tag}
                    </Badge>
                  </div>
                ))}
              </div>
              
              <div className="flex">
                <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2">
                  <Link to={`/article/${article.slug}`} onClick={scrollToTop}>
                    Read More
                  </Link>
                </Button>
              </div>
            </>
          ) : (
            // Home/Category pages: button next to second tag
            <div className="space-y-2">
              {tags.length > 0 && (
                <div className="flex">
                  <Badge variant="outline" className="text-sm px-3 py-1 border-gray-600 text-gray-300 hover:text-white hover:border-red-500 transition-colors">
                    {tags[0]}
                  </Badge>
                </div>
              )}
              {tags.length > 1 && (
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-sm px-3 py-1 border-gray-600 text-gray-300 hover:text-white hover:border-red-500 transition-colors">
                    {tags[1]}
                  </Badge>
                  <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2">
                    <Link to={`/article/${article.slug}`} onClick={scrollToTop}>
                      Read More
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
