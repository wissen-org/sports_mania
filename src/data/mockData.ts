import { Match } from '../types';

export const mockMatches: Match[] = [
  // Football matches
  {
    id: '1',
    sport: 'football',
    teamA: 'Thunder Hawks',
    teamB: 'Lightning Bolts',
    date: '2025-01-15',
    time: '14:00',
    status: 'upcoming',
    venue: 'Main Stadium'
  },
  {
    id: '2',
    sport: 'football',
    teamA: 'Fire Dragons',
    teamB: 'Storm Eagles',
    date: '2025-01-10',
    time: '16:00',
    status: 'completed',
    winner: 'Fire Dragons',
    venue: 'Main Stadium'
  },
  {
    id: '3',
    sport: 'football',
    teamA: 'Ice Wolves',
    teamB: 'Golden Lions',
    date: '2025-01-20',
    time: '18:00',
    status: 'future',
    venue: 'Secondary Field'
  },

  // Cricket matches
  {
    id: '4',
    sport: 'cricket',
    teamA: 'Royal Strikers',
    teamB: 'Champion Warriors',
    date: '2025-01-14',
    time: '10:00',
    status: 'upcoming',
    venue: 'Cricket Ground A'
  },
  {
    id: '5',
    sport: 'cricket',
    teamA: 'Power Rangers',
    teamB: 'Victory Kings',
    date: '2025-01-08',
    time: '14:30',
    status: 'completed',
    winner: 'Victory Kings',
    venue: 'Cricket Ground B'
  },

  // Chess matches
  {
    id: '6',
    sport: 'chess',
    teamA: 'Sky Rockets',
    teamB: 'Court Masters',
    date: '2025-01-16',
    time: '19:00',
    status: 'upcoming',
    venue: 'Chess Hall 1'
  },
  {
    id: '7',
    sport: 'chess',
    teamA: 'Slam Dunkers',
    teamB: 'Net Blazers',
    date: '2025-01-12',
    time: '20:00',
    status: 'completed',
    winner: 'Net Blazers',
    venue: 'Chess Hall 2'
  },

  // Badminton matches
  {
    id: '8',
    sport: 'badminton',
    category: 'Men\'s Singles',
    teamA: 'Shuttle Stars',
    teamB: 'Smash Legends',
    date: '2025-01-17',
    time: '11:00',
    status: 'upcoming',
    venue: 'Badminton Hall A'
  },
  {
    id: '9',
    sport: 'badminton',
    category: 'Women\'s Singles',
    teamA: 'Racket Rulers',
    teamB: 'Court Crushers',
    date: '2025-01-11',
    time: '15:30',
    status: 'completed',
    winner: 'Racket Rulers',
    venue: 'Badminton Hall B'
  },
  {
    id: '10',
    sport: 'badminton',
    category: 'Men\'s Doubles',
    teamA: 'Thunder Duo',
    teamB: 'Lightning Pair',
    date: '2025-01-18',
    time: '14:00',
    status: 'upcoming',
    venue: 'Badminton Hall A'
  },
  {
    id: '11',
    sport: 'badminton',
    category: 'Women\'s Doubles',
    teamA: 'Power Sisters',
    teamB: 'Victory Queens',
    date: '2025-01-19',
    time: '16:30',
    status: 'future',
    venue: 'Badminton Hall B'
  },
  {
    id: '12',
    sport: 'badminton',
    category: 'Mixed Doubles',
    teamA: 'Dynamic Duo',
    teamB: 'Perfect Pair',
    date: '2025-01-20',
    time: '10:00',
    status: 'future',
    venue: 'Badminton Hall A'
  }
];