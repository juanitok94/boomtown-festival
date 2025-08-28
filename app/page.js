'use client';

import { useState } from 'react';
import { festivalData } from './data/festival-data';

export default function Home() {
  const [selectedDay, setSelectedDay] = useState('Friday 29th');
  
  const days = ['Friday 29th', 'Saturday 30th', 'Sunday 31st'];
  
  const filteredShows = festivalData.filter(show => show.day === selectedDay);
  
  const venues = [...new Set(filteredShows.map(show => show.venue))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            Boomtown
          </h1>
          <h2 className="text-2xl md:text-3xl text-orange-400 font-light mb-2">
            FestAVL
          </h2>
          <p className="text-gray-300 text-lg">
            August 29-31, 2025 • Asheville, NC
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex justify-center gap-4 mb-12">
          {days.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-6 py-3 rounded-lg font-bold transition-all duration-200 ${
                selectedDay === day
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Venue Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {venues.map(venue => {
            const venueShows = filteredShows.filter(show => show.venue === venue);
            return (
              <div
                key={venue}
                className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-orange-400/30 shadow-xl"
              >
                <h3 className="text-2xl font-bold text-orange-400 mb-6 text-center">
                  {venue}
                </h3>
                <div className="space-y-4">
                  {venueShows.map((show, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center p-4 rounded-xl transition-all duration-200 hover:shadow-lg ${
                        show.category === 'late'
                          ? 'bg-purple-900/30 border border-purple-400/30 hover:bg-purple-800/40'
                          : 'bg-gray-800/50 border border-gray-600/30 hover:bg-gray-700/50'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="font-bold text-white text-lg">
                          {show.artist}
                        </div>
                        {show.duration && (
                          <div className="text-gray-400 text-sm">
                            Duration: {show.duration}
                          </div>
                        )}
                      </div>
                      <div className={`text-right ${
                        show.category === 'late' ? 'text-purple-300' : 'text-orange-300'
                      }`}>
                        <div className="font-bold text-lg">{show.time}</div>
                        {show.category === 'late' && (
                          <div className="text-xs text-purple-400">Late Night</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-400">
          <p>Visit us at boomtownfest.com for tickets and updates</p>
        </div>
      </div>
    </div>
  );
}