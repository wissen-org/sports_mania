import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AdminPanel } from './components/AdminPanel';
import { LoginForm } from './components/LoginForm';
import { User } from './types';
import { useMatches } from './hooks/useMatches';

function App() {
  const {
    matches,
    loading,
    error,
    addMatch,
    updateMatch,
    deleteMatch,
    updateWinner,
    bulkAddMatches
  } = useMatches();
  
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  const handleAdminToggle = () => {
    if (!isAdminMode && !user) {
      setShowLogin(true);
    } else if (isAdminMode) {
      setIsAdminMode(false);
      setUser(null);
    } else {
      setIsAdminMode(true);
    }
  };

  const handleLogin = (username: string, password: string) => {
    // Simple authentication - in a real app, this would be server-side
    if (username === 'admin' && password === 'admin123') {
      setUser({ username: 'admin', role: 'admin' });
      setIsAdminMode(true);
      setShowLogin(false);
    } else {
      alert('Invalid credentials. Use username: admin, password: admin123');
    }
  };

  if (showLogin) {
    return <LoginForm onLogin={handleLogin} onCancel={() => setShowLogin(false)} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-white text-xl font-bold">Loading Sports Mania 4.0...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-xl font-bold mb-4">Database Connection Error</p>
          <p className="text-gray-300">{error}</p>
          <p className="text-gray-400 mt-2">Using offline mode with sample data</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-black">
      <Header
        showAdminButton={true}
        onAdminToggle={handleAdminToggle}
        isAdminMode={isAdminMode}
        matches={matches}
      />
      
      {isAdminMode ? (
        <AdminPanel
          matches={matches}
          onUpdateWinner={updateWinner}
          onAddMatch={addMatch}
          onEditMatch={updateMatch}
          onDeleteMatch={deleteMatch}
          onBulkAddMatches={bulkAddMatches}
          user={user}
        />
      ) : (
        <Dashboard
          matches={matches}
          onUpdateWinner={updateWinner}
          onEditMatch={updateMatch}
          onDeleteMatch={deleteMatch}
          isAdminMode={false}
        />
      )}
    </div>
  );
}

export default App;