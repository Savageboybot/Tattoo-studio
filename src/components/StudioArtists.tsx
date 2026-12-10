import React from 'react';
import { Star } from 'lucide-react';
import { INITIAL_ARTISTS } from '../data/initialData';

interface StudioArtistsProps {
  onSelectArtistToBook: (artistId: string) => void;
}

export const StudioArtists: React.FC<StudioArtistsProps> = ({
  onSelectArtistToBook
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-sky-400 mb-1.5">
          <span>Resident Masters</span>
          <span aria-hidden="true">/</span>
          <span>Digital Stencil Architects</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight text-balance">
          Resident Tattoo Artists & Illustrators
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Each artist specializes in distinct needle disciplines and precision drafting. Select an artist to upload your inspiration references and book a drawing session.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INITIAL_ARTISTS.map(artist => (
          <div
            key={artist.id}
            className="p-6 rounded-xl bg-[#0d1118] border border-slate-800 flex flex-col justify-between space-y-5 hover:border-slate-700 transition-colors group"
          >
            <div>
              <div className="relative aspect-square rounded-lg overflow-hidden mb-4 border border-slate-800 bg-slate-950">
                <span className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-sky-400/60 z-10" />
                <span className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-sky-400/60 z-10" />
                <img
                  src={artist.avatarUrl}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-md bg-[#07090d]/85 backdrop-blur-md border border-slate-700/60 flex items-center justify-between text-xs text-white">
                  <span className="font-mono text-sky-400 font-bold tabular-nums">
                    ${artist.hourlyRate}/hr
                  </span>
                  <span className="flex items-center gap-1 font-mono text-slate-300 tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-sky-400 text-sky-400" />
                    <span>{artist.rating}</span>
                    <span className="text-slate-500">({artist.reviewCount})</span>
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-display font-bold text-white">
                {artist.name}
              </h3>
              <p className="text-xs font-mono text-sky-400 mt-0.5">
                {artist.specialty}
              </p>

              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                {artist.bio}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-400">
                {artist.portfolioTags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {idx < artist.portfolioTags.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                <span>Deposit: </span>
                <span className="text-white font-bold">${artist.depositRequired}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectArtistToBook(artist.id)}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap"
              >
                Book {artist.name.split(' ')[0]}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
