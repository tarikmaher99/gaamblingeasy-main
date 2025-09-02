import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AffiliateButtonProps {
  text: string;
  url: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'default' | 'lg';
}

export default function AffiliateButton({ 
  text, 
  url, 
  variant = 'primary', 
  size = 'default' 
}: AffiliateButtonProps) {
  const handleClick = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      onClick={handleClick}
      size={size}
      className={`
        ${variant === 'primary' 
          ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' 
          : 'bg-yellow-600 hover:bg-yellow-700'
        } 
        text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105
      `}
    >
      {text}
      <ExternalLink className="w-4 h-4 ml-2" />
    </Button>
  );
}
