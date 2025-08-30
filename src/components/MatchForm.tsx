import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
import { Match } from '../types';

interface MatchFormProps {
  onSubmit: (matchData: Omit<Match, 'id'>) => void;
  onCancel: () => void;
  initialData?: Match;
}

export const MatchForm: React.FC<MatchFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    sport: initialData?.sport || 'football' as const,
    teamA: initialData?.teamA || '',
    teamB: initialData?.teamB || '',
    date: initialData?.date || '',
    time: initialData?.time || '',
    status: initialData?.status || 'future' as const,
    venue: initialData?.venue || '',
    winner: initialData?.winner || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matchData: Omit<Match, 'id'> = {
      ...formData,
      category: formData.category || undefined,
      winner: formData.status === 'completed' ? formData.winner : undefined
    };
    onSubmit(matchData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Sport</label>
          <select
            name="sport"
            value={formData.sport}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            required
          >
            <option value="football">⚽ Football</option>
            <option value="cricket">🏏 Cricket</option>
            <option value="chess">♟️ Chess</option>
            <option value="badminton">🏸 Badminton</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            required
          >
            <option value="future">📅 Future</option>
            <option value="upcoming">🔥 Upcoming</option>
            <option value="completed">🏆 Completed</option>
          </select>
        </div>

        {formData.sport === 'badminton' && (
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            >
              <option value="">Select Category</option>
              <option value="Men's Singles">Men's Singles</option>
              <option value="Men's Doubles">Men's Doubles</option>
              <option value="Women's Singles">Women's Singles</option>
              <option value="Women's Doubles">Women's Doubles</option>
              <option value="Mixed Doubles">Mixed Doubles</option>
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Team A</label>
          <input
            type="text"
            name="teamA"
            value={formData.teamA}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            placeholder="Enter Team A name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Team B</label>
          <input
            type="text"
            name="teamB"
            value={formData.teamB}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            placeholder="Enter Team B name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2">Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-300 mb-2">Venue</label>
          <input
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
            placeholder="Enter venue name"
          />
        </div>

        {formData.status === 'completed' && (
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-300 mb-2">Winner</label>
            <select
              name="winner"
              value={formData.winner}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
              required={formData.status === 'completed'}
            >
              <option value="">Select Winner</option>
              <option value={formData.teamA}>{formData.teamA}</option>
              <option value={formData.teamB}>{formData.teamB}</option>
            </select>
          </div>
        )}
      </div>

      <div className="flex space-x-4 pt-6">
        <button
          type="submit"
          className="flex-1 flex items-center justify-center space-x-2 bg-yellow-400 text-black py-4 px-6 rounded-lg font-black hover:bg-yellow-500 transition-colors"
        >
          <Save className="h-5 w-5" />
          <span>{initialData ? 'Update Match' : 'Create Match'}</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 flex items-center justify-center space-x-2 bg-gray-700 text-white py-4 px-6 rounded-lg font-bold hover:bg-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
          <span>Cancel</span>
        </button>
      </div>
    </form>
  );
};