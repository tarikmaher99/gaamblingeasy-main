import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ArticleCard from '../components/ArticleCard';
import { allArticles } from '../data/allArticles';
import { useLanguage } from '../contexts/LanguageContext';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  useLanguage();
  
  const query = searchParams.get('q') || '';
  const searchResults = query
    ? allArticles.filter(article => article && article.title && article.excerpt && article.category).filter(article =>
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        article.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() });
      setSearchQuery('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Search Articles</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Find the latest casino reviews, betting strategies, and gambling insights</p>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search articles, strategies, reviews..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-red-500"
                />
              </div>
              <Button type="submit" size="lg" className="bg-red-600 hover:bg-red-700 px-8">
                Search
              </Button>
            </div>
          </form>
        </div>

        {/* Search Results */}
        {query && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              Search Results for "{query}"
            </h2>
            <p className="text-gray-400">
              Found {searchResults.length} article{searchResults.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {/* Results Grid */}
        {query && searchResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {searchResults.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : query && searchResults.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-white mb-4">No Results Found</h3>
            <p className="text-gray-400 mb-8">Try adjusting your search terms or browse our categories below.</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { name: 'Reviews', slug: 'reviews' },
                { name: 'Bonuses', slug: 'bonuses' },
                { name: 'Guides', slug: 'guides' },
                { name: 'News', slug: 'news' }
              ].map((category) => (
                <Button
                  key={category.slug}
                  variant="outline"
                  asChild
                  className="border-gray-600 text-gray-300 hover:bg-red-600 hover:border-red-600"
                >
                  <Link to={`/category/${category.slug}`} onClick={scrollToTop}>
                    {category.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        ) : !query ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-white mb-4">Popular Categories</h3>
            <p className="text-gray-400 mb-8">
              Browse our most popular gambling content categories
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { name: 'Reviews', slug: 'reviews', count: allArticles.filter(a => a && a.category === 'Reviews').length },
                { name: 'Bonuses', slug: 'bonuses', count: allArticles.filter(a => a && a.category === 'Bonuses').length },
                { name: 'Guides', slug: 'guides', count: allArticles.filter(a => a && a.category === 'Guides').length },
                { name: 'News', slug: 'news', count: allArticles.filter(a => a && a.category === 'News').length }
              ].map((category) => (
                <div
                  key={category.slug}
                  className="bg-gray-800 rounded-lg p-6 text-center hover:bg-gray-700 transition-colors duration-300 cursor-pointer border border-gray-600 hover:border-red-500"
                  onClick={() => {
                    window.location.href = `/category/${category.slug}`;
                    scrollToTop();
                  }}
                >
                  <h4 className="text-lg font-semibold text-white mb-2">{category.name}</h4>
                  <p className="text-gray-400 mb-4">{category.count} articles</p>
                  <div className="w-8 h-1 bg-gradient-to-r from-red-500 to-yellow-500 mx-auto"></div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
