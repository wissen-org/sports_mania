import { useState, useEffect } from 'react';
import { Match } from '../types';
import { DatabaseService } from '../lib/database';
import { mockMatches } from '../data/mockData';

export const useMatches = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load matches from MongoDB on component mount
  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const dbMatches = await DatabaseService.getAllMatches();
      
      // If no matches in database, use mock data as initial data
      if (dbMatches.length === 0) {
        console.log('No matches found in database, using mock data');
        setMatches(mockMatches);
        // Optionally seed the database with mock data
        await seedDatabase();
      } else {
        setMatches(dbMatches);
      }
    } catch (err) {
      console.error('Error loading matches:', err);
      setError('Failed to load matches from database');
      // Fallback to mock data if database fails
      setMatches(mockMatches);
    } finally {
      setLoading(false);
    }
  };

  const seedDatabase = async () => {
    try {
      await DatabaseService.bulkAddMatches(mockMatches);
      console.log('Database seeded with mock data');
    } catch (err) {
      console.error('Error seeding database:', err);
    }
  };

  const addMatch = async (matchData: Omit<Match, 'id'>) => {
    try {
      const newMatch = await DatabaseService.addMatch(matchData);
      if (newMatch) {
        setMatches(prev => [...prev, newMatch]);
        return newMatch;
      } else {
        throw new Error('Failed to add match to database');
      }
    } catch (err) {
      console.error('Error adding match:', err);
      setError('Failed to add match');
      // Fallback to local state update
      const localMatch: Match = {
        ...matchData,
        id: Date.now().toString()
      };
      setMatches(prev => [...prev, localMatch]);
      return localMatch;
    }
  };

  const updateMatch = async (matchId: string, matchData: Omit<Match, 'id'>) => {
    try {
      const success = await DatabaseService.updateMatch(matchId, matchData);
      if (success) {
        setMatches(prev => prev.map(match =>
          match.id === matchId ? { ...matchData, id: matchId } : match
        ));
      } else {
        throw new Error('Failed to update match in database');
      }
    } catch (err) {
      console.error('Error updating match:', err);
      setError('Failed to update match');
      // Fallback to local state update
      setMatches(prev => prev.map(match =>
        match.id === matchId ? { ...matchData, id: matchId } : match
      ));
    }
  };

  const deleteMatch = async (matchId: string) => {
    if (!window.confirm('Are you sure you want to delete this match?')) {
      return;
    }

    try {
      const success = await DatabaseService.deleteMatch(matchId);
      if (success) {
        setMatches(prev => prev.filter(match => match.id !== matchId));
      } else {
        throw new Error('Failed to delete match from database');
      }
    } catch (err) {
      console.error('Error deleting match:', err);
      setError('Failed to delete match');
      // Fallback to local state update
      setMatches(prev => prev.filter(match => match.id !== matchId));
    }
  };

  const updateWinner = async (matchId: string, winner: string) => {
    try {
      const success = await DatabaseService.updateWinner(matchId, winner);
      if (success) {
        setMatches(prev => prev.map(match =>
          match.id === matchId
            ? { ...match, status: 'completed' as const, winner }
            : match
        ));
      } else {
        throw new Error('Failed to update winner in database');
      }
    } catch (err) {
      console.error('Error updating winner:', err);
      setError('Failed to update winner');
      // Fallback to local state update
      setMatches(prev => prev.map(match =>
        match.id === matchId
          ? { ...match, status: 'completed' as const, winner }
          : match
      ));
    }
  };

  const bulkAddMatches = async (matchesData: Omit<Match, 'id'>[]) => {
    try {
      const newMatches = await DatabaseService.bulkAddMatches(matchesData);
      setMatches(prev => [...prev, ...newMatches]);
      return newMatches;
    } catch (err) {
      console.error('Error bulk adding matches:', err);
      setError('Failed to bulk add matches');
      // Fallback to local state update
      const localMatches: Match[] = matchesData.map(match => ({
        ...match,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
      }));
      setMatches(prev => [...prev, ...localMatches]);
      return localMatches;
    }
  };

  return {
    matches,
    loading,
    error,
    addMatch,
    updateMatch,
    deleteMatch,
    updateWinner,
    bulkAddMatches,
    refreshMatches: loadMatches
  };
};