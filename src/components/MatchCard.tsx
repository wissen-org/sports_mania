import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { Match } from '../types';

interface MatchCardProps {
  match: Match;
  onUpdateWinner?: (matchId: string, winner: string) => void;
  onEdit?: (match: Match) => void;
  onDelete?: (matchId: string) => void;
  isAdminMode?: boolean;
}

export const MatchCard: React.FC<MatchCardProps> = ({ 
  match, 
  onUpdateWinner, 
  onEdit, 
  onDelete, 
  isAdminMode = false 
}) => {
  const getStatusColor = () => {
    switch (match.status) {
      case 'upcoming': return 'border-yellow-400 bg-yellow-50';
      case 'completed': return 'border-red-500 bg-red-50';
      case 'future': return 'border-gray-400 bg-gray-50';
      default: return 'border-gray-400 bg-gray-50';
    }
  };

  const getStatusBadge = () => {
    const statusColors = {
      upcoming: 'bg-yellow-400 text-black',
      completed: 'bg-red-500 text-white',
      future: 'bg-gray-500 text-white'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${statusColors[match.status]}`}>
        {match.status}
      </span>
    );
  };

  const getSportBadge = () => {
    const sportEmojis: { [key: string]: string } = {
      football: '⚽',
      cricket: '🏏',
      chess: '♟️',
      badminton: '🏸'
    };

    return (
      <div className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center space-x-1">
        <span>{sportEmojis[match.sport]}</span>
        <span>{match.sport}</span>
      </div>
    );
  };
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={`bg-white rounded-xl p-6 shadow-lg border-2 transition-all duration-200 hover:shadow-xl ${getStatusColor()}`}>
      <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
        {getSportBadge()}
        {getStatusBadge()}
        {match.category && (
          <div className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            {match.category}
          </div>
        )}
        {match.status === 'completed' && match.winner && (
          <div className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">
            WINNER: {match.winner}
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-center mb-6">
        <div className="text-center flex-1">
          <h3 className={`text-lg font-bold ${match.winner === match.teamA ? 'text-yellow-600' : 'text-gray-800'}`}>
            {match.teamA}
          </h3>
        </div>
        <div className="px-4">
          <span className="text-2xl font-black text-red-500">VS</span>
        </div>
        <div className="text-center flex-1">
          <h3 className={`text-lg font-bold ${match.winner === match.teamB ? 'text-yellow-600' : 'text-gray-800'}`}>
            {match.teamB}
          </h3>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-center space-x-6 text-gray-600">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span className="font-semibold">{formatDate(match.date)} at {match.time}</span>
          </div>
        </div>
        
        {match.venue && (
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span className="font-medium">{match.venue}</span>
          </div>
        )}
      </div>

      {isAdminMode && (
        <div className="mt-6 pt-4 border-t border-gray-200 flex flex-wrap gap-2">
          {match.status !== 'completed' && (
            <>
              <button
                onClick={() => onUpdateWinner?.(match.id, match.teamA)}
                className="px-3 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-sm"
              >
                {match.teamA} Wins
              </button>
              <button
                onClick={() => onUpdateWinner?.(match.id, match.teamB)}
                className="px-3 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-sm"
              >
                {match.teamB} Wins
              </button>
            </>
          )}
          <button
            onClick={() => onEdit?.(match)}
            className="px-3 py-2 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete?.(match.id)}
            className="px-3 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};