'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface LoadingSpinnerProps {
  variant?: 'default' | 'overlay';
  message?: string;
}

export function LoadingSpinner({ variant = 'default', message }: LoadingSpinnerProps) {
  if (variant === 'overlay') {
    return (
      <motion.div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="card p-8 text-center max-w-sm">
          <motion.div
            className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 glow"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
          <h3 className="text-lg font-semibold text-textPrimary mb-2">
            {message || 'Generating AI Creatives...'}
          </h3>
          <p className="text-textSecondary text-sm">
            Our AI is crafting amazing ad variations for you
          </p>
          <div className="flex justify-center mt-4 space-x-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ 
                  duration: 0.6, 
                  repeat: Infinity, 
                  delay: i * 0.2 
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      <motion.div
        className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      {message && (
        <span className="ml-3 text-textSecondary">{message}</span>
      )}
    </div>
  );
}
