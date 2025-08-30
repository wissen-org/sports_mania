import React, { useState } from 'react';
import { Plus, Edit, Trophy, BarChart3, Download, Upload } from 'lucide-react';
import { Dashboard } from './Dashboard';
import { MatchForm } from './MatchForm';
import { CSVUpload } from './CSVUpload';
import { Match, User } from '../types';

interface AdminPanelProps {
  matches: Match[];
  onUpdateWinner: (matchId: string, winner: string) => void;
  onAddMatch: (matchData: Omit<Match, 'id'>) => Promise<Match | null>;
  onEditMatch: (matchId: string, matchData: Omit<Match, 'id'>) => Promise<void>;
  onDeleteMatch: (matchId: string) => void;
  onBulkAddMatches: (matches: Omit<Match, 'id'>[]) => Promise<Match[]>;
  user: User | null;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  matches,
  onUpdateWinner,
  onAddMatch,
  onEditMatch,
  onDeleteMatch,
  user
}) => {
  const [activeView, setActiveView] = useState<'dashboard' | 'add' | 'edit' | 'upload'>('dashboard');
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);

  const handleEdit = (match: Match) => {
    setEditingMatch(match);
    setActiveView('edit');
  };

  const handleEditSubmit = (matchData: Omit<Match, 'id'>) => {
    if (editingMatch) {
      onEditMatch(editingMatch.id, matchData).then(() => {
        setEditingMatch(null);
        setActiveView('dashboard');
      });
    }
  };

  const handleAddSubmit = async (matchData: Omit<Match, 'id'>) => {
    await onAddMatch(matchData);
    setActiveView('dashboard');
  };

  const handleCSVUpload = async (matches: Omit<Match, 'id'>[]) => {
    await onBulkAddMatches(matches);
    setActiveView('dashboard');
  };

  const exportData = (format: 'csv' | 'json') => {
    const data = matches.map(match => ({
      Sport: match.sport,
      'Team A': match.teamA,
      'Team B': match.teamB,
      Date: match.date,
      Time: match.time,
      Status: match.status,
      Winner: match.winner || 'TBD',
      Venue: match.venue || 'TBD'
    }));

    let content: string;
    let filename: string;
    let mimeType: string;

    if (format === 'csv') {
      const headers = Object.keys(data[0]).join(',');
      const rows = data.map(row => Object.values(row).join(','));
      content = [headers, ...rows].join('\n');
      filename = 'sports-mania-matches.csv';
      mimeType = 'text/csv';
    } else {
      content = JSON.stringify(data, null, 2);
      filename = 'sports-mania-matches.json';
      mimeType = 'application/json';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-red-900 to-gray-900 border-b-2 border-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-black text-white">
                Admin <span className="text-yellow-400">Control Panel</span>
              </h1>
              <p className="text-gray-300 font-semibold">
                Welcome back, {user?.username} | Tournament Management Hub
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold transition-all ${
                  activeView === 'dashboard'
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </button>
              
              <button
                onClick={() => setActiveView('add')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold transition-all ${
                  activeView === 'add'
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Add Match</span>
              </button>
              
              <button
                onClick={() => setActiveView('upload')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold transition-all ${
                  activeView === 'upload'
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                <Upload className="h-4 w-4" />
                <span>Upload CSV</span>
              </button>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => exportData('csv')}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>CSV</span>
                </button>
                <button
                  onClick={() => exportData('json')}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>JSON</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1">
        {activeView === 'dashboard' && (
          <Dashboard
            matches={matches}
            onUpdateWinner={onUpdateWinner}
            onEditMatch={(matchId, matchData) => {
              const match = matches.find(m => m.id === matchId);
              if (match) handleEdit({ ...matchData, id: matchId });
            }}
            onDeleteMatch={onDeleteMatch}
            isAdminMode={true}
          />
        )}
        
        {activeView === 'add' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-gray-900 rounded-xl p-8 border-2 border-yellow-400">
              <h2 className="text-2xl font-black text-white mb-6 flex items-center">
                <Plus className="h-6 w-6 mr-2 text-yellow-400" />
                Add New Match
              </h2>
              <MatchForm onSubmit={handleAddSubmit} onCancel={() => setActiveView('dashboard')} />
            </div>
          </div>
        )}
        
        {activeView === 'edit' && editingMatch && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-gray-900 rounded-xl p-8 border-2 border-red-400">
              <h2 className="text-2xl font-black text-white mb-6 flex items-center">
                <Edit className="h-6 w-6 mr-2 text-red-400" />
                Edit Match
              </h2>
              <MatchForm
                initialData={editingMatch}
                onSubmit={handleEditSubmit}
                onCancel={() => {
                  setEditingMatch(null);
                  setActiveView('dashboard');
                }}
              />
            </div>
          </div>
        )}
        
        {activeView === 'upload' && (
          <CSVUpload
            onUpload={handleCSVUpload}
            onCancel={() => setActiveView('dashboard')}
          />
        )}
      </div>
    </div>
  );
};