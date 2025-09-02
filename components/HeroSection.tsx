import React from 'react';
import { Link } from 'react-router-dom';
import { Star, TrendingUp, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../contexts/LanguageContext';

function HeroSection() {
  useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900 py-20">
      <div className="absolute inset-0 opacity-50"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
              Gamblingeasy
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Your ultimate destination for expert casino reviews, winning strategies, and insider tips. 
            Discover the best casinos, master your favorite games, and maximize your winnings.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
              <Link to="/category/reviews" onClick={scrollToTop}>
                Explore Casino Reviews
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">
              <Link to="/category/guides" onClick={scrollToTop}>
                Read Guides
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-red-600/20">
              <Star className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Expert Reviews</h3>
              <p className="text-gray-400 text-sm">Honest, detailed casino reviews from industry professionals</p>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-red-600/20">
              <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Winning Strategies</h3>
              <p className="text-gray-400 text-sm">Proven tactics to improve your odds and maximize profits</p>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-red-600/20">
              <Shield className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-400 text-sm">Only licensed and regulated casinos we trust</p>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-red-600/20">
              <Zap className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Latest Updates</h3>
              <p className="text-gray-400 text-sm">Stay current with industry news and trends</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
