import { supabase } from './supabase';
import { Match } from '../types';

export class DatabaseService {
  private static tableName = 'matches';

  static async getAllMatches(): Promise<Match[]> {
    if (!supabase) {
      // Fallback to localStorage if Supabase is not configured
      return this.getLocalMatches();
    }

    try {
      const { data, error } = await supabase
        .from(this.tableName)
        .select('*')
        .order('date', { ascending: true });

      if (error) {
        console.error('Supabase error:', error);
        return this.getLocalMatches();
      }

      return data || [];
    } catch (error) {
      console.error('Database connection error:', error);
      return this.getLocalMatches();
    }
  }

  static async addMatch(matchData: Omit<Match, 'id'>): Promise<Match | null> {
    if (!supabase) {
      return this.addLocalMatch(matchData);
    }

    try {
      const { data, error } = await supabase
        .from(this.tableName)
        .insert([matchData])
        .select()
        .single();

      if (error) {
        console.error('Supabase error:', error);
        return this.addLocalMatch(matchData);
      }

      return data;
    } catch (error) {
      console.error('Database error:', error);
      return this.addLocalMatch(matchData);
    }
  }

  static async updateMatch(matchId: string, matchData: Omit<Match, 'id'>): Promise<boolean> {
    if (!supabase) {
      return this.updateLocalMatch(matchId, matchData);
    }

    try {
      const { error } = await supabase
        .from(this.tableName)
        .update(matchData)
        .eq('id', matchId);

      if (error) {
        console.error('Supabase error:', error);
        return this.updateLocalMatch(matchId, matchData);
      }

      return true;
    } catch (error) {
      console.error('Database error:', error);
      return this.updateLocalMatch(matchId, matchData);
    }
  }

  static async deleteMatch(matchId: string): Promise<boolean> {
    if (!supabase) {
      return this.deleteLocalMatch(matchId);
    }

    try {
      const { error } = await supabase
        .from(this.tableName)
        .delete()
        .eq('id', matchId);

      if (error) {
        console.error('Supabase error:', error);
        return this.deleteLocalMatch(matchId);
      }

      return true;
    } catch (error) {
      console.error('Database error:', error);
      return this.deleteLocalMatch(matchId);
    }
  }

  static async updateWinner(matchId: string, winner: string): Promise<boolean> {
    if (!supabase) {
      return this.updateLocalWinner(matchId, winner);
    }

    try {
      const { error } = await supabase
        .from(this.tableName)
        .update({ 
          winner, 
          status: 'completed' 
        })
        .eq('id', matchId);

      if (error) {
        console.error('Supabase error:', error);
        return this.updateLocalWinner(matchId, winner);
      }

      return true;
    } catch (error) {
      console.error('Database error:', error);
      return this.updateLocalWinner(matchId, winner);
    }
  }

  static async bulkAddMatches(matchesData: Omit<Match, 'id'>[]): Promise<Match[]> {
    if (!supabase) {
      return this.bulkAddLocalMatches(matchesData);
    }

    try {
      const { data, error } = await supabase
        .from(this.tableName)
        .insert(matchesData)
        .select();

      if (error) {
        console.error('Supabase error:', error);
        return this.bulkAddLocalMatches(matchesData);
      }

      return data || [];
    } catch (error) {
      console.error('Database error:', error);
      return this.bulkAddLocalMatches(matchesData);
    }
  }

  // LocalStorage fallback methods
  private static getLocalMatches(): Promise<Match[]> {
    return new Promise((resolve) => {
      try {
        const stored = localStorage.getItem('sports_mania_matches');
        const matches = stored ? JSON.parse(stored) : [];
        resolve(matches);
      } catch (error) {
        console.error('Error loading matches from localStorage:', error);
        resolve([]);
      }
    });
  }

  private static addLocalMatch(matchData: Omit<Match, 'id'>): Promise<Match | null> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getLocalMatches();
        const newMatch: Match = {
          ...matchData,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        };
        
        matches.push(newMatch);
        localStorage.setItem('sports_mania_matches', JSON.stringify(matches));
        resolve(newMatch);
      } catch (error) {
        console.error('Error adding match:', error);
        resolve(null);
      }
    });
  }

  private static updateLocalMatch(matchId: string, matchData: Omit<Match, 'id'>): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getLocalMatches();
        const index = matches.findIndex(match => match.id === matchId);
        
        if (index !== -1) {
          matches[index] = { ...matchData, id: matchId };
          localStorage.setItem('sports_mania_matches', JSON.stringify(matches));
          resolve(true);
        } else {
          resolve(false);
        }
      } catch (error) {
        console.error('Error updating match:', error);
        resolve(false);
      }
    });
  }

  private static deleteLocalMatch(matchId: string): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getLocalMatches();
        const filteredMatches = matches.filter(match => match.id !== matchId);
        
        if (filteredMatches.length !== matches.length) {
          localStorage.setItem('sports_mania_matches', JSON.stringify(filteredMatches));
          resolve(true);
        } else {
          resolve(false);
        }
      } catch (error) {
        console.error('Error deleting match:', error);
        resolve(false);
      }
    });
  }

  private static updateLocalWinner(matchId: string, winner: string): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getLocalMatches();
        const index = matches.findIndex(match => match.id === matchId);
        
        if (index !== -1) {
          matches[index] = {
            ...matches[index],
            winner,
            status: 'completed' as const
          };
          localStorage.setItem('sports_mania_matches', JSON.stringify(matches));
          resolve(true);
        } else {
          resolve(false);
        }
      } catch (error) {
        console.error('Error updating winner:', error);
        resolve(false);
      }
    });
  }

  private static bulkAddLocalMatches(matchesData: Omit<Match, 'id'>[]): Promise<Match[]> {
    return new Promise(async (resolve) => {
      try {
        const existingMatches = await this.getLocalMatches();
        const newMatches: Match[] = matchesData.map(match => ({
          ...match,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        }));
        
        const allMatches = [...existingMatches, ...newMatches];
        localStorage.setItem('sports_mania_matches', JSON.stringify(allMatches));
        resolve(newMatches);
      } catch (error) {
        console.error('Error bulk adding matches:', error);
        resolve([]);
      }
    });
  }
}