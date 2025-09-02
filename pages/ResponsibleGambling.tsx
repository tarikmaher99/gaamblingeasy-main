import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, AlertTriangle, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../contexts/LanguageContext';

export default function ResponsibleGambling() {
  useLanguage();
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
            <h1 className="text-4xl font-bold text-white mb-4">Responsible Gambling</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We are committed to promoting responsible gambling and ensuring our users have a safe and enjoyable experience.
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-red max-w-none">
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-red-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Our Commitment</h2>
              </div>
              <p className="text-gray-300 mb-4">
                At Gamblingeasy, we believe that gambling should be an entertaining and enjoyable activity. 
                We are committed to promoting responsible gambling practices and providing resources to help 
                our users make informed decisions about their gambling activities.
              </p>
            </section>

            <section className="mb-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Warning Signs</h2>
              </div>
              <p className="text-gray-300 mb-4">
                It's important to recognize the warning signs of problem gambling. If you or someone you know 
                is experiencing any of the following, it may be time to seek help:
              </p>
              <ul className="text-gray-300 list-disc list-inside space-y-2 ml-4">
                <li>Spending more money or time on gambling than intended</li>
                <li>Neglecting work, family, or other responsibilities due to gambling</li>
                <li>Borrowing money or selling possessions to fund gambling</li>
                <li>Feeling anxious, depressed, or irritable when not gambling</li>
                <li>Lying to family and friends about gambling activities</li>
                <li>Chasing losses by gambling more to try to win back money</li>
                <li>Gambling to escape problems or relieve negative emotions</li>
              </ul>
            </section>

            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Heart className="w-6 h-6 text-red-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Responsible Gambling Tips</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Set Limits</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Set a budget before you start gambling</li>
                    <li>• Decide how much time you'll spend gambling</li>
                    <li>• Never gamble with money you can't afford to lose</li>
                    <li>• Don't chase your losses</li>
                  </ul>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Stay in Control</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Take regular breaks from gambling</li>
                    <li>• Don't gamble when you're upset or stressed</li>
                    <li>• Avoid gambling under the influence of alcohol</li>
                    <li>• Keep gambling as entertainment, not a way to make money</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Users className="w-6 h-6 text-blue-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Responsible Gaming Tools & Strategies</h2>
              </div>
              <p className="text-gray-300 mb-4">
                Maintaining control over your gambling activities is essential for a safe and enjoyable experience. 
                Here are practical tools and strategies to help you stay in control:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Time Management</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Set strict time limits for gaming sessions</li>
                    <li>• Use a timer to track your playing time</li>
                    <li>• Take regular breaks every 30-60 minutes</li>
                    <li>• Plan activities before and after gambling</li>
                    <li>• Avoid playing when tired or stressed</li>
                  </ul>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Money Management</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Create a dedicated entertainment budget</li>
                    <li>• Never borrow money to gamble</li>
                    <li>• Set deposit limits on gaming accounts</li>
                    <li>• Keep detailed records of spending</li>
                    <li>• Use separate accounts for gambling funds</li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Personal Boundaries</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Set win and loss limits beforehand</li>
                    <li>• Never chase losses</li>
                    <li>• Maintain balance with other activities</li>
                    <li>• Be honest with yourself about habits</li>
                    <li>• Keep gambling separate from emotions</li>
                  </ul>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Digital Wellbeing</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Use reality check notifications</li>
                    <li>• Set up screen time limits</li>
                    <li>• Enable automatic session timeouts</li>
                    <li>• Review activity statements regularly</li>
                    <li>• Use cooling-off periods when needed</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Self-Exclusion</h2>
              <p className="text-gray-300 mb-4">
                If you feel that you need to take a break from gambling, many jurisdictions offer 
                self-exclusion programs. These programs allow you to voluntarily ban yourself from 
                gambling establishments and online gambling sites for a specified period.
              </p>
              <div className="bg-yellow-900/20 border border-yellow-600/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-yellow-400 mb-2">Important Notice</h3>
                <p className="text-gray-300">
                  If you're experiencing thoughts of self-harm or suicide, please contact the National 
                  Suicide Prevention Lifeline at 988 or visit 988lifeline.org 
                  for immediate assistance. Help is available 24/7.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Our Role</h2>
              <p className="text-gray-300 mb-4">
                As a gambling information and review platform, we are committed to:
              </p>
              <ul className="text-gray-300 list-disc list-inside space-y-2 ml-4">
                <li>Providing accurate and unbiased information about gambling</li>
                <li>Promoting responsible gambling practices</li>
                <li>Including responsible gambling information in our content</li>
                <li>Supporting organizations that help problem gamblers</li>
                <li>Maintaining transparency about our affiliate relationships</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
