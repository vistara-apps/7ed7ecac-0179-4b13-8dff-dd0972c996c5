'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Video, Instagram } from 'lucide-react';

interface SocialLinkButtonProps {
  variant: 'farcaster' | 'tiktok' | 'instagram';
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
}

export function SocialLinkButton({ variant, onClick, isActive, disabled }: SocialLinkButtonProps) {
  const getIcon = () => {
    switch (variant) {
      case 'farcaster':
        return <MessageCircle className="w-5 h-5" />;
      case 'tiktok':
        return <Video className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
    }
  };

  const getLabel = () => {
    switch (variant) {
      case 'farcaster':
        return 'Farcaster';
      case 'tiktok':
        return 'TikTok';
      case 'instagram':
        return 'Instagram';
    }
  };

  const getColors = () => {
    if (disabled) return 'bg-surface/50 text-textSecondary border-white/5';
    if (isActive) return 'bg-primary text-white border-primary';
    
    switch (variant) {
      case 'farcaster':
        return 'bg-purple-600/20 text-purple-400 border-purple-400/30 hover:bg-purple-600/30';
      case 'tiktok':
        return 'bg-pink-600/20 text-pink-400 border-pink-400/30 hover:bg-pink-600/30';
      case 'instagram':
        return 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border-purple-400/30 hover:from-purple-600/30 hover:to-pink-600/30';
    }
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg border font-medium text-sm transition-all duration-200 flex items-center space-x-2 ${getColors()} disabled:cursor-not-allowed`}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      {getIcon()}
      <span>{getLabel()}</span>
    </motion.button>
  );
}
