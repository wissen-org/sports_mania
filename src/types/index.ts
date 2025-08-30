export interface Match {
  id: string;
  _id?: string; // MongoDB ObjectId
  sport: 'football' | 'cricket' | 'chess' | 'badminton';
  category?: string;
  teamA: string;
  teamB: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'future';
  winner?: string;
  venue?: string;
}

export interface DashboardStats {
  totalMatches: number;
  completedMatches: number;
  upcomingMatches: number;
  futureMatches: number;
  sportBreakdown: {
    [key: string]: {
      total: number;
      completed: number;
      upcoming: number;
      future: number;
    };
  };
}

export interface User {
  username: string;
  role: 'admin';
}