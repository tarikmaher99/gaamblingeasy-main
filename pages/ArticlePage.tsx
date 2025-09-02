import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AffiliateButton from '../components/AffiliateButton';
import ArticleCard from '../components/ArticleCard';
import { allArticles } from '../data/allArticles';
import { useLanguage } from '../contexts/LanguageContext';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { currentLanguage } = useLanguage();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const article = allArticles.find(a => a && a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-gray-400 mb-6">The requested article does not exist.</p>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const relatedArticles = allArticles
    .filter(a => a && a.id && a.category)
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="text-gray-400 hover:text-gray-300 hover:scale-105 transition-all duration-300 hover:bg-transparent rounded-lg px-4 py-2">
            <Link to="/" onClick={scrollToTop}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <article className="bg-gray-800 rounded-lg overflow-hidden shadow-xl">
          <div className="relative">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-red-600 text-white">
                {article.category}
              </Badge>
            </div>
          </div>

          <div className="p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{article.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-6">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                 <span>{article.readTime} min read</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="border-gray-600 text-gray-400">
                  {tag}
                </Badge>
              ))}
            </div>



            {/* Article Content */}
            <div className="prose prose-invert prose-red max-w-none">
              <div className="text-gray-300 leading-relaxed">
                {article.content.split('\n').map((line, index) => {
                  // Check if line contains a CTA link
                  const ctaMatch = line.match(/\[🎰 Play Now on ([^\]]+)\]\(([^)]+)\)/);
                  if (ctaMatch) {
                    const buttonText = ctaMatch[1];
                    const buttonUrl = ctaMatch[2];
                    // Count how many CTAs we've found so far to determine color
                    const ctaCount = article.content.split('\n').slice(0, index).filter(l => l.match(/\[🎰 Play Now on ([^\]]+)\]\(([^)]+)\)/)).length;
                    return (
                      <div key={index} className="my-4">
                        <AffiliateButton
                          text={buttonText}
                          url={buttonUrl}
                          variant="primary"
                          size="default"
                        />
                      </div>
                    );
                  }
                  
                  // Handle markdown headings
                  if (line.startsWith('# ')) {
                    return <h1 key={index} className="text-3xl font-bold text-white mt-8 mb-6">{line.replace('# ', '')}</h1>;
                  }
                  if (line.startsWith('## ')) {
                    return <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4">{line.replace('## ', '')}</h2>;
                  }
                  if (line.startsWith('### ')) {
                    return <h3 key={index} className="text-xl font-bold text-white mt-6 mb-3">{line.replace('### ', '')}</h3>;
                  }
                  if (line.startsWith('#### ')) {
                    return <h4 key={index} className="text-lg font-bold text-white mt-4 mb-2">{line.replace('#### ', '')}</h4>;
                  }
                  
                  // Handle HTML tables
                  if (line.trim().startsWith('<table')) {
                    // Find the complete table HTML
                    let tableContent = '';
                    let i = index;
                    while (i < article.content.split('\n').length && !article.content.split('\n')[i].trim().endsWith('</table>')) {
                      tableContent += article.content.split('\n')[i] + '\n';
                      i++;
                    }
                    tableContent += article.content.split('\n')[i] + '\n';
                    
                    return (
                      <div key={index} className="my-6 overflow-x-auto">
                        <div dangerouslySetInnerHTML={{ __html: tableContent }} />
                      </div>
                    );
                  }
                  
                  // Handle HTML divs (like Pro Tip boxes)
                  if (line.trim().startsWith('<div')) {
                    // Find the complete div HTML
                    let divContent = '';
                    let i = index;
                    let divDepth = 0;
                    
                    while (i < article.content.split('\n').length) {
                      const currentLine = article.content.split('\n')[i];
                      divContent += currentLine + '\n';
                      
                      if (currentLine.trim().startsWith('<div')) {
                        divDepth++;
                      }
                      if (currentLine.trim().startsWith('</div>')) {
                        divDepth--;
                        if (divDepth === 0) break;
                      }
                      
                      i++;
                    }
                    
                    return (
                      <div key={index} className="my-6">
                        <div dangerouslySetInnerHTML={{ __html: divContent }} />
                      </div>
                    );
                  }
                  
                  // Skip lines that are part of a table or div (already processed)
                  if (line.trim().startsWith('<tr') || line.trim().startsWith('<td') || line.trim().startsWith('<th') || line.trim().startsWith('<thead') || line.trim().startsWith('<tbody') || line.trim().startsWith('<colgroup') || line.trim().startsWith('<col') || line.trim().startsWith('</colgroup') || line.trim().startsWith('</col') || line.trim().startsWith('</table>') || line.trim().startsWith('</tr>') || line.trim().startsWith('</td>') || line.trim().startsWith('</th>') || line.trim().startsWith('</thead>') || line.trim().startsWith('</tbody') || line.trim().startsWith('<p') || line.trim().startsWith('</p>') || line.trim().startsWith('<span') || line.trim().startsWith('</span>') || line.trim().startsWith('<h4') || line.trim().startsWith('</h4>') || line.trim().startsWith('</div>') || line.trim().startsWith('  <div') || line.trim().startsWith('  <p') || line.trim().startsWith('  <span') || line.trim().startsWith('  <h4') || line.trim().startsWith('    <span') || line.trim().startsWith('    <h4') || line.trim().startsWith('    <p') || line.trim().startsWith('  </div') || line.trim().startsWith('    </div')) {
                    return null;
                  }
                  
                  // Handle bold text
                  if (line.includes('**')) {
                    const processedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                    return <div key={index} className="mb-2" dangerouslySetInnerHTML={{ __html: processedLine }} />;
                  }
                  
                  // Handle bullet points
                  if (line.startsWith('- ')) {
                    return <li key={index} className="ml-4 mb-1">{line.replace('- ', '')}</li>;
                  }
                  
                  // Handle empty lines
                  if (line.trim() === '') {
                    return <div key={index} className="mb-2"></div>;
                  }
                  
                  return <div key={index} className="mb-2">{line}</div>;
                })}
              </div>
            </div>

            {/* Bottom Affiliate CTAs */}
            {article.affiliateLinks.length > 0 && (
              <div className="mt-12 bg-gray-700 rounded-lg p-6 border border-red-600/20">
                <h3 className="text-xl font-semibold text-white mb-4 text-center">Ready to Get Started?</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {article.affiliateLinks.map((link, index) => (
                    <AffiliateButton
                      key={index}
                      text={link.text}
                      url={link.url}
                      size="lg"
                      variant="primary"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.id} article={relatedArticle} isRelatedArticle={true} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
