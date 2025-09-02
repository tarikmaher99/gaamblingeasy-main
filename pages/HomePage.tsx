import React, { useEffect, useState } from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedCasino from '../components/FeaturedCasino';
import ArticleCard from '../components/ArticleCard';
import ArticleSorter, { SortOption } from '../components/ArticleSorter';
import { allArticles } from '../data/allArticles';
import type { Article } from '../types/article';
import { useLanguage } from '../contexts/LanguageContext';

export default function HomePage() {
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [articlesToShow, setArticlesToShow] = useState(6);
  const [email, setEmail] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailMessage, setEmailMessage] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionStep, setSubscriptionStep] = useState<'idle' | 'subscribing' | 'subscribed'>('idle');
  useLanguage();

  useEffect(() => {
    // Check if we should scroll to top after refresh
    if (sessionStorage.getItem('scrollToTop') === 'true') {
      sessionStorage.removeItem('scrollToTop');
      // Force scroll to top immediately with a small delay to ensure page is loaded
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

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

  const sortedArticles = sortArticles(allArticles, sortOption);
  
  // Filter out any invalid articles
  const validArticles = sortedArticles.filter(article => 
    article && 
    article.id && 
    article.title && 
    article.category && 
    article.image
  );
  
  const displayedArticles = validArticles.slice(0, articlesToShow);
  
  const handleLoadMore = () => {
    setArticlesToShow(prev => Math.min(prev + 6, validArticles.length));
  };
  
  const handleLoadLess = () => {
    setArticlesToShow(6);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = async () => {
    if (!email.trim()) {
      setEmailStatus('error');
      setEmailMessage('Please enter an email address');
      return;
    }

    if (!validateEmail(email)) {
      setEmailStatus('error');
      setEmailMessage('Please enter a valid email address');
      return;
    }

    // Start subscribing
    setSubscriptionStep('subscribing');
    setIsSubscribing(true);
    setEmailStatus('idle');
    setEmailMessage('');

    try {
      // Simulate API call - replace with actual newsletter signup logic
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show subscribed state
      setSubscriptionStep('subscribed');
      setEmailStatus('success');
      setEmailMessage('Thank you for subscribing!');
      setEmail('');
      
      // Keep "Subscribed" state for 2 seconds, then reset
      setTimeout(() => {
        setIsSubscribing(false);
        setSubscriptionStep('idle');
        setEmailStatus('idle');
        setEmailMessage('');
      }, 2000);
    } catch (error) {
      setEmailStatus('error');
      setEmailMessage('Something went wrong. Please try again.');
      setSubscriptionStep('idle');
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubscribe();
    }
  };
  
  const categories = [
    { name: 'Reviews', slug: 'reviews', count: validArticles.filter(a => a.category === 'Reviews').length },
    { name: 'Bonuses', slug: 'bonuses', count: validArticles.filter(a => a.category === 'Bonuses').length },
    { name: 'Guides', slug: 'guides', count: validArticles.filter(a => a.category === 'Guides').length },
    { name: 'News', slug: 'news', count: validArticles.filter(a => a.category === 'News').length }
  ];



  return (
    <div>
      <HeroSection />
      
      {/* Featured Casino */}
      <FeaturedCasino />
      
      {/* Featured Articles */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
            <div className="text-center lg:text-left mb-6 lg:mb-0">
              <h2 className="text-3xl font-bold text-white mb-4">Featured Articles</h2>
              <p className="text-gray-400 max-w-2xl">Discover our latest insights, reviews, and strategies to enhance your gambling experience</p>
            </div>
            <ArticleSorter currentSort={sortOption} onSortChange={setSortOption} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          
          {/* Load More Button */}
          {articlesToShow < validArticles.length && (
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
          {articlesToShow >= validArticles.length && validArticles.length > 6 && (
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
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">FAQ</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Frequently Asked Questions about online gambling, casino games, and betting strategies</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-red-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-500 cursor-pointer overflow-hidden transform">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute top-4 right-4 w-16 h-16 bg-red-500/20 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-4 h-4 bg-red-500 rounded-lg mr-4 group-hover:rotate-45 transition-transform duration-500"></div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors duration-300">Is online gambling legal?</h3>
                </div>
                <p className="text-gray-300 text-base leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">Online gambling legality varies by country and jurisdiction. Always check your local laws before participating in any online gambling activities.</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">Legal Information</span>
                  <div className="flex items-center space-x-2 text-gray-500 group-hover:text-red-400 transition-colors duration-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    <span className="text-xs uppercase tracking-wider font-medium">Active</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-yellow-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 cursor-pointer overflow-hidden transform">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-500/20 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-4 h-4 bg-yellow-500 rounded-lg mr-4 group-hover:rotate-45 transition-transform duration-500"></div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors duration-300">How do I choose a reliable casino?</h3>
                </div>
                <p className="text-gray-300 text-base leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">Look for licensed casinos with good reviews, secure payment methods, and fair gaming practices. Check for SSL encryption and responsible gambling tools.</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">Casino Guide</span>
                  <div className="flex items-center space-x-2 text-gray-500 group-hover:text-yellow-400 transition-colors duration-300">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    <span className="text-xs uppercase tracking-wider font-medium">Active</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-blue-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 cursor-pointer overflow-hidden transform">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute top-4 right-4 w-16 h-16 bg-blue-500/20 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-4 h-4 bg-blue-500 rounded-lg mr-4 group-hover:rotate-45 transition-transform duration-500"></div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">What are the best betting strategies?</h3>
                </div>
                <p className="text-gray-300 text-base leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">Successful betting requires research, bankroll management, and understanding odds. Never bet more than you can afford to lose.</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">Strategy</span>
                  <div className="flex items-center space-x-2 text-gray-500 group-hover:text-blue-400 transition-colors duration-300">
                    <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    <span className="text-xs uppercase tracking-wider font-medium">Active</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-green-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500 cursor-pointer overflow-hidden transform">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-green-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute top-4 right-4 w-16 h-16 bg-green-500/20 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-4 h-4 bg-green-500 rounded-lg mr-4 group-hover:rotate-45 transition-transform duration-500"></div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">How do I stay safe while gambling online?</h3>
                </div>
                <p className="text-gray-300 text-base leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">Use strong passwords, enable two-factor authentication, only gamble on secure networks, and set strict limits on your spending and time.</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">Safety</span>
                  <div className="flex items-center space-x-2 text-gray-500 group-hover:text-green-400 transition-colors duration-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full group-hover:text-green-400 transition-colors duration-300"></div>
                    <span className="text-xs uppercase tracking-wider font-medium">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-red-900/20 to-yellow-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-gray-400 mb-8">Get the latest casino reviews, betting strategies, and exclusive bonuses delivered to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
              autoComplete="email"
              name="email"
            />
            <button 
              onClick={handleSubscribe}
              disabled={isSubscribing}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              {subscriptionStep === 'subscribing' ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Subscribing...
                </div>
              ) : subscriptionStep === 'subscribed' ? (
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Subscribed
                </div>
              ) : (
                'Subscribe'
              )}
            </button>
          </div>
          {emailStatus === 'success' && (
            <p className="mt-4 text-green-400 text-sm">{emailMessage}</p>
          )}
          {emailStatus === 'error' && (
            <p className="mt-4 text-red-400 text-sm">{emailMessage}</p>
          )}
        </div>
      </section>
    </div>
  );
}
