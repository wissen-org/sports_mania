import { Match } from '../types';

// Local storage service for matches
export class MatchService {
  private static storageKey = 'sports_mania_matches';

  static getAllMatches(): Promise<Match[]> {
    return new Promise((resolve) => {
      try {
        const stored = localStorage.getItem(this.storageKey);
        const matches = stored ? JSON.parse(stored) : [];
        resolve(matches);
      } catch (error) {
        console.error('Error loading matches from localStorage:', error);
        resolve([]);
      }
    });
  }

  static addMatch(matchData: Omit<Match, 'id'>): Promise<Match | null> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getAllMatches();
        const newMatch: Match = {
          ...matchData,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        };
        
        matches.push(newMatch);
        localStorage.setItem(this.storageKey, JSON.stringify(matches));
        resolve(newMatch);
      } catch (error) {
        console.error('Error adding match:', error);
        resolve(null);
      }
    });
  }

  static updateMatch(matchId: string, matchData: Omit<Match, 'id'>): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getAllMatches();
        const index = matches.findIndex(match => match.id === matchId);
        
        if (index !== -1) {
          matches[index] = { ...matchData, id: matchId };
          localStorage.setItem(this.storageKey, JSON.stringify(matches));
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

  static deleteMatch(matchId: string): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getAllMatches();
        const filteredMatches = matches.filter(match => match.id !== matchId);
        
        if (filteredMatches.length !== matches.length) {
          localStorage.setItem(this.storageKey, JSON.stringify(filteredMatches));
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

  static updateWinner(matchId: string, winner: string): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const matches = await this.getAllMatches();
        const index = matches.findIndex(match => match.id === matchId);
        
        if (index !== -1) {
          matches[index] = {
            ...matches[index],
            winner,
            status: 'completed' as const
          };
          localStorage.setItem(this.storageKey, JSON.stringify(matches));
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

  static bulkAddMatches(matchesData: Omit<Match, 'id'>[]): Promise<Match[]> {
    return new Promise(async (resolve) => {
      try {
        const existingMatches = await this.getAllMatches();
        const newMatches: Match[] = matchesData.map(match => ({
          ...match,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        }));
        
        const allMatches = [...existingMatches, ...newMatches];
        localStorage.setItem(this.storageKey, JSON.stringify(allMatches));
        resolve(newMatches);
      } catch (error) {
        console.error('Error bulk adding matches:', error);
        resolve([]);
      }
    });
  }
}