import React, { useState } from 'react';
import { Calendar, Search, ShieldCheck, PenTool, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/initialData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenTracker: () => void;
  onExploreArtists: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenTracker,
  onExploreArtists
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="relative pt-8 pb-14 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-80 bg-sky-400/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">

          {/* Left Column: Futuristic Architectural Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sky-400 mb-4">
              <span>Digital Stencil Atelier</span>
              <span aria-hidden="true" className="text-slate-600">/</span>
              <span>Real-Time Session Sync</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold text-white tracking-tight leading-[1.08] mb-6 max-w-2xl text-balance">
              Precision tattoo drawing, instant booking, and live stencil tracking.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl font-normal">
              Upload visual references, collaborate directly with resident artists on digital stencil proofs, lock appointments with transparent deposits, and track every stage from concept to skin.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 rounded-md hover:bg-sky-300 transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Tattoo Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenTracker}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-mono uppercase tracking-wider text-slate-200 bg-[#0d1118] border border-slate-700/80 rounded-md hover:bg-slate-800/80 hover:border-sky-400/50 hover:text-white transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4 text-sky-400" />
                <span>Track INK-8492</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 border-t border-slate-800/80 pt-5 font-mono">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>100% Deposit Credited to Final Piece</span>
              </span>
              <span className="flex items-center gap-2">
                <PenTool className="w-4 h-4 text-sky-400" />
                <span>Digital Proof Approval Before Session</span>
              </span>
            </div>
          </div>

          {/* Right Column: Futuristic Atelier Visual Frame */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#0d1118] shadow-2xl group lg:h-full min-h-[360px]">
              {/* Subtle architectural corner markers */}
              <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-sky-400/70 z-10" />
              <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-sky-400/70 z-10" />
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-sky-400/70 z-10" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-sky-400/70 z-10" />

              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Futuristic Atelier Noir artist drafting digital tattoo schematics on glass drafting tablet"
                  className="w-full h-80 sm:h-96 lg:h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                />
              ) : (
                <div className="w-full h-80 sm:h-96 lg:h-full bg-gradient-to-br from-slate-900 via-[#0d1118] to-slate-950 flex flex-col items-center justify-center p-8 text-center">
                  <PenTool className="w-10 h-10 text-sky-400 mb-3" />
                  <p className="font-display font-bold text-white text-lg">Atelier Noir Digital Drafting</p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/95 via-[#07090d]/35 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-[#0d1118]/90 backdrop-blur-md border border-slate-700/60 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] text-sky-400 font-mono uppercase tracking-wider">
                    <span>Active Draft</span>
                    <span aria-hidden="true">/</span>
                    <span>Elena Vance</span>
                  </div>
                  <p className="text-sm font-display font-bold text-white mt-0.5 truncate">
                    Bio-Botanical Iris & Vector Arcs
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Forearm stencil · 3.5h slot
                  </p>
                </div>
                <button
                  onClick={onExploreArtists}
                  className="px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-sky-300 border border-sky-400/40 rounded-md hover:bg-sky-400/10 transition-colors whitespace-nowrap shrink-0"
                >
                  Artists
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-metric strip below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="p-4 rounded-lg bg-[#0d1118] border border-slate-800/80">
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
                2,450+
              </div>
              <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Custom Sketches Drafted
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#0d1118] border border-slate-800/80">
              <div className="text-2xl sm:text-3xl font-display font-bold text-sky-400 tabular-nums">
                $100
              </div>
              <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Transparent Upfront Deposit
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#0d1118] border border-slate-800/80">
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
                48 Hours
              </div>
              <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Stencil Preview Window
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#0d1118] border border-slate-800/80">
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
                4.98 / 5.0
              </div>
              <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Verified Client Rating
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
