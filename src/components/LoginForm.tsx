import React, { useState } from 'react';
import { Lock, User, Trophy } from 'lucide-react';

interface LoginFormProps {
  onLogin: (username: string, password: string) => void;
  onCancel: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-gray-900 p-8 rounded-xl shadow-2xl border-2 border-yellow-400 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-yellow-400 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Trophy className="h-8 w-8 text-black" />
          </div>
          <h2 className="text-3xl font-black text-white mb-2">Admin Access</h2>
          <p className="text-gray-400 font-semibold">Sports Mania 4.0 Control Panel</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
                placeholder="Enter admin username"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border-2 border-gray-600 rounded-lg text-white font-semibold focus:border-yellow-400 focus:outline-none"
                placeholder="Enter admin password"
                required
              />
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-yellow-400 text-black py-3 px-6 rounded-lg font-black hover:bg-yellow-500 transition-colors"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-700 text-white py-3 px-6 rounded-lg font-bold hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
        
        <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm font-semibold text-center">
            Demo Credentials:<br />
            <span className="text-yellow-400">Username:</span> admin<br />
            <span className="text-yellow-400">Password:</span> admin123
          </p>
        </div>
      </div>
    </div>
  );
};