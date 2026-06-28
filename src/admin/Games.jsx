import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { Gamepad2, Plus, Edit, Trash2, X, AlertCircle } from 'lucide-react';

const Games = () => {
  const [games, setGames] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentGame, setCurrentGame] = useState({
    id: null,
    name: '',
    description: '',
    image: '',
    rules: '',
    maxPlayers: 4
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = () => {
    setGames(mockDb.getGames());
  };

  const handleOpenForm = (game = null) => {
    if (game) {
      setCurrentGame({ ...game });
    } else {
      setCurrentGame({
        id: null,
        name: '',
        description: '',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
        rules: '',
        maxPlayers: 4
      });
    }
    setIsEditing(true);
    setMessage('');
  };

  const handleCloseForm = () => {
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentGame(prev => ({
      ...prev,
      [name]: name === 'maxPlayers' ? parseInt(value, 10) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentGame.name || !currentGame.description) {
      setMessage("Please fill out the game name and description.");
      return;
    }

    mockDb.saveGame(currentGame);
    loadGames();
    setIsEditing(false);
    setMessage('');
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this game? This action cannot be undone.")) {
      mockDb.deleteGame(id);
      loadGames();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div className="page-header-futuristic">
          <h1 className="text-3xl font-extrabold">Ecosystem Games</h1>
          <p className="text-sm text-gray-400 mt-2">Configure live games, modify tournament constraints, or release new titles.</p>
        </div>
        {!isEditing && (
          <button 
            onClick={() => handleOpenForm()}
            className="btn-primary py-2.5 px-4 text-sm flex items-center gap-1.5"
          >
            <Plus size={16} />
            <span>Add Game</span>
          </button>
        )}
      </div>

      {/* CRUD Form overlay or drawer */}
      {isEditing && (
        <div className="bg-[#161B2F] p-6 rounded-xl border border-purple-500/20 max-w-2xl animate-fade-in">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold font-display text-white">
              {currentGame.id ? "Edit Game Settings" : "Create New Game Title"}
            </h3>
            <button 
              onClick={handleCloseForm}
              className="text-gray-400 hover:text-white cursor-pointer bg-transparent border-none"
            >
              <X size={20} />
            </button>
          </div>

          {message && (
            <div className="mb-4 p-3.5 rounded bg-amber-500/15 text-amber-400 text-xs flex items-center gap-2 border border-amber-500/20">
              <AlertCircle size={16} />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-group mb-0">
                <label className="form-label">Game Name</label>
                <input
                  type="text"
                  name="name"
                  value={currentGame.name}
                  onChange={handleInputChange}
                  placeholder="e.g. BGMI PC, Apex Legends"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group mb-0">
                <label className="form-label">Max Players (Squad Limit)</label>
                <input
                  type="number"
                  name="maxPlayers"
                  value={currentGame.maxPlayers}
                  onChange={handleInputChange}
                  placeholder="e.g. 4, 100"
                  className="form-input"
                  required
                  min="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Cover Banner URL</label>
              <input
                type="text"
                name="image"
                value={currentGame.image}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Image path or https://..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Short Description</label>
              <textarea
                name="description"
                value={currentGame.description}
                onChange={handleInputChange}
                className="form-input h-20 resize-none"
                placeholder="Brief summary shown on user dashboards..."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Rules & Regulations</label>
              <textarea
                name="rules"
                value={currentGame.rules}
                onChange={handleInputChange}
                className="form-input h-32"
                placeholder="Write specific tournament constraints (one per line)..."
                required
              />
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t border-white/5">
              <button 
                type="button" 
                onClick={handleCloseForm}
                className="btn-secondary py-2 px-4 text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary py-2 px-5 text-xs cursor-pointer"
              >
                {currentGame.id ? "Save Settings" : "Publish Game"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Game Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map(game => (
          <div key={game.id} className="relative group">
            {/* Overlay admin actions */}
            <div className="absolute top-3 left-3 z-10 flex gap-1.5 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => handleOpenForm(game)}
                className="p-2 rounded-lg bg-black/60 text-purple-400 hover:text-white border border-white/10 backdrop-blur-sm cursor-pointer hover:bg-purple-600 transition-colors"
                title="Edit Game"
              >
                <Edit size={14} />
              </button>
              <button 
                onClick={() => handleDelete(game.id)}
                className="p-2 rounded-lg bg-black/60 text-red-400 hover:text-white border border-white/10 backdrop-blur-sm cursor-pointer hover:bg-red-600 transition-colors"
                title="Delete Game"
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div className="game-card h-full flex flex-col justify-between">
              {/* Game image */}
              <div className="aspect-video w-full overflow-hidden bg-gray-900">
                <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Gamepad2 size={20} className="text-purple-400" />
                    {game.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                    {game.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/5 text-xs text-gray-500 font-bold flex justify-between">
                  <span>MAX PLAYERS: {game.maxPlayers}</span>
                  <span className="text-purple-400 hover:underline cursor-pointer" onClick={() => handleOpenForm(game)}>Edit Details</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Games;
