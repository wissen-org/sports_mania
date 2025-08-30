import React, { useState } from 'react';
import { Trophy, Calendar, Target, Clock } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { SportTab } from './SportTab';
import { Match, DashboardStats } from '../types';

interface DashboardProps {
  matches: Match[];
  onUpdateWinner: (matchId: string, winner: string) => void;
  onEditMatch: (matchId: string, matchData: Omit<Match, 'id'>) => void;
  onDeleteMatch: (matchId: string) => void;
  isAdminMode: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  matches,
  onUpdateWinner,
  onEditMatch,
  onDeleteMatch,
  isAdminMode
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeBadmintonCategory, setActiveBadmintonCategory] = useState<string>('all');

  // Calculate stats
  const stats: DashboardStats = {
    totalMatches: matches.length,
    completedMatches: matches.filter(m => m.status === 'completed').length,
    upcomingMatches: matches.filter(m => m.status === 'upcoming').length,
    futureMatches: matches.filter(m => m.status === 'future').length,
    sportBreakdown: {
      football: {
        total: matches.filter(m => m.sport === 'football').length,
        completed: matches.filter(m => m.sport === 'football' && m.status === 'completed').length,
        upcoming: matches.filter(m => m.sport === 'football' && m.status === 'upcoming').length,
        future: matches.filter(m => m.sport === 'football' && m.status === 'future').length,
      },
      cricket: {
        total: matches.filter(m => m.sport === 'cricket').length,
        completed: matches.filter(m => m.sport === 'cricket' && m.status === 'completed').length,
        upcoming: matches.filter(m => m.sport === 'cricket' && m.status === 'upcoming').length,
        future: matches.filter(m => m.sport === 'cricket' && m.status === 'future').length,
      },
      chess: {
        total: matches.filter(m => m.sport === 'chess').length,
        completed: matches.filter(m => m.sport === 'chess' && m.status === 'completed').length,
        upcoming: matches.filter(m => m.sport === 'chess' && m.status === 'upcoming').length,
        future: matches.filter(m => m.sport === 'chess' && m.status === 'future').length,
      },
      badminton: {
        total: matches.filter(m => m.sport === 'badminton').length,
        completed: matches.filter(m => m.sport === 'badminton' && m.status === 'completed').length,
        upcoming: matches.filter(m => m.sport === 'badminton' && m.status === 'upcoming').length,
        future: matches.filter(m => m.sport === 'badminton' && m.status === 'future').length,
      }
    }
  };

  const sports = ['all', 'football', 'cricket', 'chess', 'badminton'];
  const sportEmojis: { [key: string]: string } = {
    all: '🏆',
    football: '⚽',
    cricket: '🏏',
    chess: '♟️',
    badminton: '🏸'
  };

  const badmintonCategories = [
    { key: 'all', label: 'All Categories' },
    { key: "Men's Singles", label: "Men's Singles" },
    { key: "Men's Doubles", label: "Men's Doubles" },
    { key: "Women's Singles", label: "Women's Singles" },
    { key: "Women's Doubles", label: "Women's Doubles" },
    { key: "Mixed Doubles", label: "Mixed Doubles" }
  ];
  const getFilteredMatches = () => {
    let filteredMatches = matches;
    
    if (activeTab !== 'all') {
      filteredMatches = filteredMatches.filter(match => match.sport === activeTab);
    }
    
    if (activeTab === 'badminton' && activeBadmintonCategory !== 'all') {
      filteredMatches = filteredMatches.filter(match => match.category === activeBadmintonCategory);
    }
    
    return filteredMatches;
  };

  const getDisplayStats = () => {
    const filteredMatches = getFilteredMatches();
    return {
      totalMatches: filteredMatches.length,
      completedMatches: filteredMatches.filter(m => m.status === 'completed').length,
      upcomingMatches: filteredMatches.filter(m => m.status === 'upcoming').length,
      futureMatches: filteredMatches.filter(m => m.status === 'future').length,
    };
  };

  const displayStats = getDisplayStats();

  const handleEditWrapper = (match: Match) => {
    onEditMatch(match.id, {
      sport: match.sport,
      teamA: match.teamA,
      teamB: match.teamB,
      date: match.date,
      time: match.time,
      status: match.status,
      winner: match.winner,
      venue: match.venue
    });
  };

  const handleTabChange = (sport: string) => {
    setActiveTab(sport);
    if (sport !== 'badminton') {
      setActiveBadmintonCategory('all');
    }
  };
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Stats Dashboard */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black text-white mb-4">
              {activeTab === 'all' ? 'Tournament' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} <span className="text-yellow-400">Dashboard</span>
            </h2>
            <p className="text-gray-300 text-lg font-semibold">
              {activeTab === 'all' 
                ? 'Real-time updates and match statistics' 
                : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} match statistics${activeTab === 'badminton' && activeBadmintonCategory !== 'all' ? ` - ${activeBadmintonCategory}` : ''}`
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Matches"
              value={displayStats.totalMatches}
              icon={Trophy}
              color="yellow"
            />
            <StatsCard
              title="Completed"
              value={displayStats.completedMatches}
              icon={Target}
              color="red"
            />
            <StatsCard
              title="Upcoming"
              value={displayStats.upcomingMatches}
              icon={Clock}
              color="white"
            />
            <StatsCard
              title="Future"
              value={displayStats.futureMatches}
              icon={Calendar}
              color="white"
            />
          </div>
        </div>
      </div>

      {/* Sport Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          {sports.map((sport) => (
            <button
              key={sport}
              onClick={() => handleTabChange(sport)}
              className={`px-6 py-3 rounded-lg font-bold text-lg transition-all duration-200 border-2 ${
                activeTab === sport
                  ? 'bg-yellow-400 text-black border-yellow-400 shadow-lg transform scale-105'
                  : 'bg-gray-800 text-white border-gray-600 hover:border-yellow-400 hover:text-yellow-400'
              }`}
            >
              <span className="mr-2">{sportEmojis[sport]}</span>
              {sport === 'all' ? 'All Sports' : sport.charAt(0).toUpperCase() + sport.slice(1)}
              {activeTab === sport && (
                <span className="ml-2 text-sm bg-red-500 text-white px-2 py-1 rounded-full">
                  {sport === 'all' ? stats.totalMatches : stats.sportBreakdown[sport]?.total || 0}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Badminton Category Tabs */}
        {activeTab === 'badminton' && (
          <div className="flex flex-wrap justify-center mb-6 gap-2">
            {badmintonCategories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveBadmintonCategory(category.key)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 border ${
                  activeBadmintonCategory === category.key
                    ? 'bg-red-500 text-white border-red-500 shadow-md'
                    : 'bg-gray-700 text-gray-300 border-gray-600 hover:border-red-400 hover:text-red-400'
                }`}
              >
                {category.label}
                {activeBadmintonCategory === category.key && (
                  <span className="ml-2 text-xs bg-yellow-400 text-black px-2 py-1 rounded-full">
                    {category.key === 'all' 
                      ? matches.filter(m => m.sport === 'badminton').length
                      : matches.filter(m => m.sport === 'badminton' && m.category === category.key).length
                    }
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
        {/* Match Display */}
        <div className="min-h-96">
          <SportTab
            sport={activeTab}
            matches={getFilteredMatches()}
            isAdminMode={isAdminMode}
            onUpdateWinner={onUpdateWinner}
            onEdit={handleEditWrapper}
            onDelete={onDeleteMatch}
          />
        </div>
      </div>
    </div>
  );
};