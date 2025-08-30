import React from 'react';
import { Calendar, Users } from 'lucide-react';
import { Match } from '../types';

interface HeaderProps {
  showAdminButton: boolean;
  onAdminToggle: () => void;
  isAdminMode: boolean;
  matches: Match[];
}

export const Header: React.FC<HeaderProps> = ({ showAdminButton, onAdminToggle, isAdminMode, matches }) => {
  // Calculate unique teams from all matches
  const uniqueTeams = new Set<string>();
  matches.forEach(match => {
    uniqueTeams.add(match.teamA);
    uniqueTeams.add(match.teamB);
  });
  const teamCount = uniqueTeams.size;

  return (
    <header className="bg-black border-b-4 border-red-500 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <img 
              src="/public/SPROTS (5).png" 
              alt="Sports Mania 4.0 Logo" 
              className="h-16 w-16 object-contain"
            />
            <div>
              <h1 className="text-3xl font-black text-white">
                Sports Mania <span className="text-yellow-400">4.0</span>
              </h1>
              <p className="text-gray-300 font-medium">Tournament Central Hub</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center space-x-6 text-white">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-yellow-400" />
                <span className="font-semibold">Sept 2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-yellow-400" />
                <span className="font-semibold">{teamCount} Teams</span>
              </div>
            </div>
            
            {showAdminButton && (
              <button
                onClick={onAdminToggle}
                className={`px-6 py-3 rounded-lg font-bold transition-all duration-200 border-2 ${
                  isAdminMode
                    ? 'bg-red-500 text-white border-red-500 hover:bg-red-600'
                    : 'bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-500'
                }`}
              >
                {isAdminMode ? 'Exit Admin' : 'Admin Panel'}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};