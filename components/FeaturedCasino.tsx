import React, { useState } from 'react';

interface Casino {
  id: number;
  name: string;
  logo: string;
  rating: number;
  welcomeBonus: string;
  freeSpins: number;
  ctaText: string;
  url: string;
}

const casinos: Casino[] = [
  {
    id: 1,
    name: "Bet365",
    logo: "https://via.placeholder.com/80x40/1e40af/ffffff?text=Bet365",
    rating: 4.8,
    welcomeBonus: "€500",
    freeSpins: 200,
    ctaText: "Play Now",
    url: "https://www.bet365.com"
  },
  {
    id: 2,
    name: "888 Casino",
    logo: "https://via.placeholder.com/80x40/059669/ffffff?text=888",
    rating: 4.7,
    welcomeBonus: "€1000",
    freeSpins: 100,
    ctaText: "Play Now",
    url: "https://www.888casino.com"
  },
  {
    id: 3,
    name: "LeoVegas",
    logo: "https://via.placeholder.com/80x40/dc2626/ffffff?text=LeoVegas",
    rating: 4.6,
    welcomeBonus: "€600",
    freeSpins: 100,
    ctaText: "Play Now",
    url: "https://www.leovegas.com"
  },
  {
    id: 4,
    name: "PokerStars",
    logo: "https://via.placeholder.com/80x40/7c3aed/ffffff?text=PokerStars",
    rating: 4.9,
    welcomeBonus: "€800",
    freeSpins: 150,
    ctaText: "Play Now",
    url: "https://www.pokerstars.com"
  },
  {
    id: 5,
    name: "Unibet",
    logo: "https://via.placeholder.com/80x40/ea580c/ffffff?text=Unibet",
    rating: 4.5,
    welcomeBonus: "€750",
    freeSpins: 120,
    ctaText: "Play Now",
    url: "https://www.unibet.com"
  },
  {
    id: 6,
    name: "Royal Panda",
    logo: "https://via.placeholder.com/80x40/be185d/ffffff?text=Royal+Panda",
    rating: 4.7,
    welcomeBonus: "€900",
    freeSpins: 180,
    ctaText: "Play Now",
    url: "https://www.royalpanda.com"
  },
  {
    id: 7,
    name: "Stake",
    logo: "https://via.placeholder.com/80x40/0891b2/ffffff?text=Stake",
    rating: 4.8,
    welcomeBonus: "€650",
    freeSpins: 90,
    ctaText: "Play Now",
    url: "https://stake.com"
  },
  {
    id: 8,
    name: "FanDuel",
    logo: "https://via.placeholder.com/80x40/16a34a/ffffff?text=FanDuel",
    rating: 4.6,
    welcomeBonus: "€550",
    freeSpins: 110,
    ctaText: "Play Now",
    url: "https://www.fanduel.com"
  }
];

export default function FeaturedCasino() {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = React.useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (sliderRef.current?.offsetLeft || 0));
    setScrollLeft(sliderRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - (sliderRef.current.offsetLeft || 0);
    const walk = (x - startX) * 0.75;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (sliderRef.current?.offsetLeft || 0));
    setScrollLeft(sliderRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !sliderRef.current) return;
    const x = e.touches[0].pageX - (sliderRef.current.offsetLeft || 0);
    const walk = (x - startX) * 0.75;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Update current index based on scroll position
  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollPosition = sliderRef.current.scrollLeft;
      const cardWidth = 256 + 24; // w-64 (256px) + gap-8 (32px)
      const newIndex = Math.round(scrollPosition / cardWidth);
      setCurrentIndex(Math.max(0, Math.min(newIndex, casinos.length - 1)));
    }
  };



  return (
    <section className="py-12 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Casino Slider */}
        <div className="mb-6">
                                           <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-white mb-4">Top Casinos</h2>
              <p className="text-gray-400 text-sm">Explore our curated selection of premium online casinos</p>
            </div>
          
                     <div className="relative">
             {/* Gradient Fade Effect - Right Edge */}
             <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-gray-900 to-transparent z-10 pointer-events-none"></div>
             
             
             
                                                                                                               {/* Casino Grid */}
                             <div 
                   ref={sliderRef}
                   className="flex gap-8 px-16 py-8 overflow-x-auto scrollbar-hide select-none"
                   onMouseDown={handleMouseDown}
                   onMouseMove={handleMouseMove}
                   onMouseUp={handleMouseUp}
                   onMouseLeave={handleMouseUp}
                   onTouchStart={handleTouchStart}
                   onTouchMove={handleTouchMove}
                   onTouchEnd={handleTouchEnd}
                   onTouchCancel={handleTouchEnd}
                   onScroll={handleScroll}
                   style={{ 
                     cursor: 'grab',
                     scrollBehavior: isDragging ? 'auto' : 'smooth',
                     userSelect: 'none'
                   }}
                 >
                                                                                                           {casinos.map((casino, index) => (
                    <div
                      key={casino.id}
                      className={`group relative bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 border border-gray-600 hover:border-yellow-500 flex-shrink-0 w-64 shadow-lg hover:shadow-xl text-center transform ${
                        casino.rating >= 4.8 
                          ? 'hover:scale-110 hover:shadow-2xl hover:-translate-y-2' 
                          : 'hover:scale-105 hover:-translate-y-1'
                      }`}
                    >
                    
                                                                                                                                                                                                                                                                                                                                                       {/* Casino Logo - Top Center */}
                        <div className="mb-4 flex justify-center">
                          <div className="bg-white rounded-full shadow-md w-20 h-20 flex items-center justify-center overflow-hidden">
                            <img 
                              src={`/logos/${casino.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                              alt={casino.name}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                              }}
                            />
                          </div>
                        </div>
                   
                   {/* Casino Name */}
                   <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                     {casino.name}
                   </h3>
                   
                                                                               {/* Rating Display */}
                     <div className="mb-4 flex justify-center">
                       <div className="flex items-center space-x-2">
                         <div className="flex items-center bg-yellow-500/20 rounded-full px-3 py-1">
                           <span className="text-yellow-400 text-lg mr-1">⭐</span>
                           <span className="text-white text-sm font-semibold">
                             {casino.rating}/5
                           </span>
                         </div>
                       </div>
                     </div>
                    
                    {/* Welcome Bonus */}
                    <div className="mb-6">
                      <p className="text-white text-lg font-bold">
                        {casino.welcomeBonus} + {casino.freeSpins} Free Spins
                      </p>
                    </div>
                    
                                         {/* CTA Button */}
                     <a 
                       href={casino.url}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="block w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 text-center"
                     >
                       {casino.ctaText}
                     </a>
                 </div>
               ))}
                                                   </div>
              
                                            {/* Scroll Dots Indicator */}
               <div className="flex justify-center mt-6 relative">
                 <div className="flex space-x-2">
                   {casinos.map((_, index) => (
                     <button
                       key={index}
                       onClick={() => {
                         if (sliderRef.current) {
                           const cardWidth = 256 + 24; // w-64 + gap-8
                           sliderRef.current.scrollTo({
                             left: index * cardWidth,
                             behavior: 'smooth'
                           });
                         }
                       }}
                       className={`w-2 h-2 rounded-full transition-all duration-300 ${
                         index === currentIndex 
                           ? 'bg-red-500 scale-125' 
                           : 'bg-gray-600 hover:bg-gray-500'
                       }`}
                       aria-label={`Go to casino ${index + 1}`}
                     />
                   ))}
                 </div>
                 
                 {/* Gradient Fade Effect - Right Edge of Dots */}
                 <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-gray-900 to-transparent pointer-events-none"></div>
               </div>
              
              
           </div>
         </div>
       </div>
     </section>
  );
}
