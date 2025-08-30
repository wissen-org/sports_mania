import React from 'react';
import { MatchCard } from './MatchCard';
import { Match } from '../types';

interface SportTabProps {
  sport: string;
  matches: Match[];
  isAdminMode: boolean;
  onUpdateWinner: (matchId: string, winner: string) => void;
  onEdit: (match: Match) => void;
  onDelete: (matchId: string) => void;
}

export const SportTab: React.FC<SportTabProps> = ({
  sport,
  matches,
  isAdminMode,
  onUpdateWinner,
  onEdit,
  onDelete
}) => {
  const upcomingMatches = matches.filter(m => m.status === 'upcoming');
  const completedMatches = matches.filter(m => m.status === 'completed');
  const futureMatches = matches.filter(m => m.status === 'future');

  const renderSection = (title: string, matchList: Match[], titleColor: string) => {
    if (matchList.length === 0) return null;

    return (
      <div className="mb-8">
        <h2 className={`text-2xl font-black mb-6 ${titleColor} uppercase tracking-wide`}>
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchList.map(match => (
            <MatchCard
              key={match.id}
              match={match}
              onUpdateWinner={onUpdateWinner}
              onEdit={onEdit}
              onDelete={onDelete}
              isAdminMode={isAdminMode}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {renderSection('🔥 Upcoming Matches', upcomingMatches, 'text-yellow-400')}
      {renderSection('🏆 Completed Matches', completedMatches, 'text-red-400')}
      {renderSection('📅 Future Matches', futureMatches, 'text-gray-400')}
      
      {matches.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-xl font-semibold">
            No matches scheduled for {sport.charAt(0).toUpperCase() + sport.slice(1)} yet
          </p>
        </div>
      )}
    </div>
  );
};