'use client';

import { useState } from 'react';
import { Star, Share, Eye, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface AdVariation {
  adVariationId: string;
  generatedImageURL: string;
  generatedCopy: string;
  performanceScore: number;
  platform: string;
}

interface AdCardProps {
  variation: AdVariation;
  variant?: 'default' | 'preview';
  onPreview?: () => void;
  onPost?: () => void;
  isPosting?: boolean;
}

export function AdCard({ variation, variant = 'default', onPreview, onPost, isPosting }: AdCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const getPerformanceColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getPerformanceIcon = (score: number) => {
    if (score >= 80) return '🔥';
    if (score >= 60) return '⚡';
    return '💡';
  };

  return (
    <motion.div 
      className="card p-4 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image */}
      <div className="relative mb-4 rounded-lg overflow-hidden bg-surface/50">
        {!imageLoaded && (
          <div className="w-full h-48 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        <img
          src={variation.generatedImageURL}
          alt="Generated ad creative"
          className={`w-full h-48 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
        />
        
        {/* Performance Score Badge */}
        <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-lg text-xs flex items-center space-x-1">
          <span>{getPerformanceIcon(variation.performanceScore)}</span>
          <span className={`font-bold ${getPerformanceColor(variation.performanceScore)}`}>
            {variation.performanceScore}
          </span>
        </div>
      </div>

      {/* Copy */}
      <div className="mb-4">
        <p className="text-textPrimary font-medium leading-relaxed">
          {variation.generatedCopy}
        </p>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs text-textSecondary mb-4">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <Star className="w-3 h-3" />
            <span>4.5</span>
          </span>
          <span className="flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>2.3k</span>
          </span>
        </div>
        <span className="capitalize text-primary">{variation.platform}</span>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        {onPreview && (
          <button
            onClick={onPreview}
            className="button-secondary flex-1 flex items-center justify-center space-x-2 text-sm"
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
        )}
        
        {onPost && (
          <button
            onClick={onPost}
            disabled={isPosting}
            className="button-accent flex-1 flex items-center justify-center space-x-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPosting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Share className="w-4 h-4" />
            )}
            <span>{isPosting ? 'Posting...' : 'Post Now'}</span>
            {!isPosting && <ChevronRight className="w-3 h-3" />}
          </button>
        )}
      </div>
    </motion.div>
  );
}
