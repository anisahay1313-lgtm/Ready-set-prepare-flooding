/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, MessageSquareHeart, ExternalLink } from 'lucide-react';

interface HeaderProps {
  onNavigateHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateHome }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-200 shadow-xs">
      {/* Top red accent line */}
      <div className="h-1.5 bg-[#BA1510] w-full" />
      
      <div className="max-w-md mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Approved British Red Cross Brand Logo */}
        <button
          onClick={onNavigateHome}
          className="flex items-center text-left hover:opacity-90 transition-opacity cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-lg py-1 px-1 -ml-1"
          type="button"
          aria-label="British Red Cross - Return to Profile"
        >
          <img
            src="/assets/aistudio/image_f99f54f6.png"
            alt="British Red Cross"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </button>

        {/* Right side: survey button + user avatar */}
        <div className="flex items-center gap-2">
          <a
            href="https://forms.cloud.microsoft/e/M2BG66Kzr6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-full bg-red-50 hover:bg-red-100 border-2 border-[#BA1510] text-[#BA1510] font-black text-xs transition-colors shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            aria-label="Give feedback on Microsoft Forms (opens in new tab)"
            title="Complete our short survey"
          >
            <MessageSquareHeart className="w-4 h-4 text-[#BA1510]" />
            <span>Survey</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#BA1510]" />
          </a>

          <div 
            className="w-10 h-10 rounded-full bg-zinc-100 border-2 border-zinc-300 flex items-center justify-center text-zinc-950"
            title="Household Profile Active"
            aria-label="Household Profile Active"
            role="img"
          >
            <User className="w-5 h-5 text-zinc-950" />
          </div>
        </div>
      </div>
    </header>
  );
};
