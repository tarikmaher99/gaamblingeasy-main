import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Users, BookOpen, Newspaper, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../contexts/LanguageContext';

export default function AboutUs() {
  const { currentLanguage } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="text-gray-400 hover:text-white">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">About Gamblingeasy</h1>
          </div>

        {/* Content */}
        <div className="prose prose-invert prose-red max-w-none">
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-red-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-gray-300 mb-4">
                We are dedicated to providing comprehensive, unbiased information about online casinos and gambling platforms. 
                Our goal is to help users make informed decisions through detailed reviews, guides, and educational content.
              </p>
              <p className="text-gray-300">
                At Gamblingeasy, we believe that knowledge is power. By providing transparent, accurate information, 
                we empower our users to make the best choices for their online gambling experience while maintaining 
                responsible gaming practices.
              </p>
            </section>

            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Users className="w-6 h-6 text-blue-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">What We Offer</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <Shield className="w-5 h-5 text-red-400 mr-2" />
                    <h3 className="text-lg font-semibold text-white">Casino Reviews</h3>
                  </div>
                  <p className="text-gray-300 text-sm">
                    In-depth analysis of online casinos, including games, bonuses, security, and user experience. 
                    Our comprehensive reviews cover everything from game variety to payment methods.
                  </p>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <BookOpen className="w-5 h-5 text-green-400 mr-2" />
                    <h3 className="text-lg font-semibold text-white">Gambling Guides</h3>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Educational content covering various gambling games, strategies, and responsible gaming practices. 
                    Learn the rules, strategies, and tips for popular casino games.
                  </p>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <Newspaper className="w-5 h-5 text-blue-400 mr-2" />
                    <h3 className="text-lg font-semibold text-white">Industry News</h3>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Latest updates on gambling regulations, new casino launches, and industry developments. 
                    Stay informed about the ever-changing world of online gambling.
                  </p>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                    <h3 className="text-lg font-semibold text-white">Safety Information</h3>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Important details about licensing, security measures, and player protection features. 
                    Your safety and security are our top priorities.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Our Commitment</h2>
              <p className="text-gray-300 mb-4">
                We maintain strict editorial independence and provide honest, accurate information. 
                While we may have affiliate relationships with some casinos, this never influences our reviews or recommendations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Editorial Independence</h3>
                  <ul className="text-gray-300 space-y-2 text-sm">
                    <li>• Unbiased casino reviews and ratings</li>
                    <li>• Objective analysis of games and features</li>
                    <li>• Transparent affiliate disclosure</li>
                    <li>• No paid-for positive reviews</li>
                  </ul>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Quality Standards</h3>
                  <ul className="text-gray-300 space-y-2 text-sm">
                    <li>• Thorough research and verification</li>
                    <li>• Regular content updates</li>
                    <li>• Expert insights and analysis</li>
                    <li>• User-focused recommendations</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Why Choose Gamblingeasy?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-red-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-red-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Trusted Information</h3>
                  <p className="text-gray-300 text-sm">
                    Get reliable, up-to-date information from industry experts and thorough research.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">User-First Approach</h3>
                  <p className="text-gray-300 text-sm">
                    Everything we do is designed to help you make better, safer gambling decisions.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-green-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Comprehensive Coverage</h3>
                  <p className="text-gray-300 text-sm">
                    From beginner guides to advanced strategies, we cover all aspects of online gambling.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Our Values</h2>
              <div className="bg-gray-700 rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Transparency</h3>
                    <p className="text-gray-300 text-sm">
                      We believe in complete transparency about our methods, relationships, and recommendations. 
                      You'll always know where our information comes from and how we reach our conclusions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Responsibility</h3>
                    <p className="text-gray-300 text-sm">
                      Promoting responsible gambling is at the heart of everything we do. We provide tools, 
                      resources, and information to help users gamble safely and responsibly.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
