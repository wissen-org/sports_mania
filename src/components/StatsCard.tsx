import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: 'yellow' | 'red' | 'white';
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    yellow: 'bg-yellow-400 text-black border-yellow-500',
    red: 'bg-red-500 text-white border-red-600',
    white: 'bg-gray-800 text-white border-gray-600'
  };

  return (
    <div className={`${colorClasses[color]} p-6 rounded-xl border-2 shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-2xl`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-semibold ${color === 'yellow' ? 'text-gray-700' : 'text-gray-300'} uppercase tracking-wide`}>
            {title}
          </p>
          <p className="text-4xl font-black mt-2">{value}</p>
        </div>
        <Icon className={`h-12 w-12 ${color === 'yellow' ? 'text-gray-700' : color === 'red' ? 'text-red-100' : 'text-yellow-400'}`} />
      </div>
    </div>
  );
};