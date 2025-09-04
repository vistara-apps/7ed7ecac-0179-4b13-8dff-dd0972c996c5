'use client';

import { Sparkles } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

export function Header() {
  return (
    <header className="w-full border-b border-white/10 bg-surface/50 backdrop-blur-sm">
      <div className="max-w-screen-lg mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gradient">AdSpark AI</h1>
            <p className="text-sm text-textSecondary">AI-Powered Ad Creative Generator</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-6 text-sm text-textSecondary">
            <span>🎯 41 Generations</span>
            <span>💝 2% Success</span>
            <span>📊 55 Performance Score</span>
          </div>
          <ConnectWallet />
        </div>
      </div>
    </header>
  );
}
