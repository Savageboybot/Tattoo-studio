import React, { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeTab: 'book' | 'tracker' | 'dashboard' | 'artists' | 'reviews';
  onSelectTab: (tab: 'book' | 'tracker' | 'dashboard' | 'artists' | 'reviews') => void;
  onOpenBooking: () => void;
  activeBookingCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenBooking,
  activeBookingCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: 'book' | 'tracker' | 'dashboard' | 'artists' | 'reviews') => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#07090d]/90 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">

          {/* Zone 1: Single text element wordmark */}
          <button
            onClick={() => handleNavClick('dashboard')}
            className="font-display font-extrabold text-lg tracking-[0.18em] text-white uppercase whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            ATELIER NOIR
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button
              onClick={() => handleNavClick('dashboard')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'dashboard'
                  ? 'text-white border-sky-400 font-semibold'
                  : 'border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              Dashboard
            </button>

            <button
              onClick={() => handleNavClick('tracker')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'tracker'
                  ? 'text-white border-sky-400 font-semibold'
                  : 'border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              {activeBookingCount > 0 ? `Live Tracker (${activeBookingCount})` : 'Live Tracker'}
            </button>

            <button
              onClick={() => handleNavClick('artists')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'artists'
                  ? 'text-white border-sky-400 font-semibold'
                  : 'border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              Artists
            </button>

            <button
              onClick={() => handleNavClick('reviews')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'reviews'
                  ? 'text-white border-sky-400 font-semibold'
                  : 'border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              Reviews
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 rounded-md hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Session</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/60 focus-visible:outline-2 focus-visible:outline-sky-400"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800 flex flex-col gap-1.5">
            <button
              onClick={() => handleNavClick('dashboard')}
              className={`w-full text-left px-3 py-2.5 text-sm rounded-md ${
                activeTab === 'dashboard' ? 'text-sky-300 bg-slate-900 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => handleNavClick('tracker')}
              className={`w-full text-left px-3 py-2.5 text-sm rounded-md ${
                activeTab === 'tracker' ? 'text-sky-300 bg-slate-900 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {activeBookingCount > 0 ? `Live Tracker (${activeBookingCount})` : 'Live Tracker'}
            </button>
            <button
              onClick={() => handleNavClick('artists')}
              className={`w-full text-left px-3 py-2.5 text-sm rounded-md ${
                activeTab === 'artists' ? 'text-sky-300 bg-slate-900 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              Artists
            </button>
            <button
              onClick={() => handleNavClick('reviews')}
              className={`w-full text-left px-3 py-2.5 text-sm rounded-md ${
                activeTab === 'reviews' ? 'text-sky-300 bg-slate-900 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              Reviews
            </button>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 rounded-md hover:bg-sky-300 transition-colors"
              >
                Book Session
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
