import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { Search, UserMinus, ShieldAlert, Eye, UserCheck, ShieldCheck } from 'lucide-react';

const Players = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    setUsers(mockDb.getUsers());
  };

  const handleToggleBlock = (userId) => {
    const list = mockDb.getUsers();
    const updatedList = list.map(u => {
      if (u.id === userId) {
        return { ...u, isBlocked: !u.isBlocked };
      }
      return u;
    });
    mockDb.deleteUser(userId); // simple workaround to save updated list
    updatedList.forEach(u => mockDb.saveUser(u));
    loadUsers();
    
    // Update active modal user if open
    if (selectedUser && selectedUser.id === userId) {
      setSelectedUser(prev => ({ ...prev, isBlocked: !prev.isBlocked }));
    }
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm("Are you sure you want to permanently delete this user?")) {
      mockDb.deleteUser(userId);
      loadUsers();
      if (selectedUser && selectedUser.id === userId) {
        setSelectedUser(null);
      }
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.username.toLowerCase().includes(search.toLowerCase()) || 
                          u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">Manage Users</h1>
        <p className="text-sm text-gray-400 mt-2">Review profiles, edit status, block, or delete system players and captains.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#161B2F] p-4 rounded-xl border border-white/5">
        <div className="relative w-full sm:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text"
            placeholder="Search by username or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input pl-10"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          {['All', 'Player', 'Captain'].map(filter => (
            <button
              key={filter}
              onClick={() => setRoleFilter(filter)}
              className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                roleFilter === filter 
                  ? 'bg-purple-600 border-purple-400 text-white shadow-neon' 
                  : 'bg-black/20 border-white/5 text-gray-400 hover:text-white'
              }`}
            >
              {filter}s
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout: Table and Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Table List */}
        <div className="lg:col-span-2 bg-[#161B2F] rounded-xl border border-white/5 overflow-hidden">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-gray-500 py-8">
                      No matching users found.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <img src={u.profilePicture} alt={u.username} className="w-8 h-8 rounded-full bg-white/5 border border-purple-500/20" />
                          <div>
                            <p className="font-semibold text-white text-sm">@{u.username}</p>
                            <p className="text-xs text-gray-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          u.role === 'Captain' 
                            ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20' 
                            : u.role === 'Admin'
                            ? 'bg-red-500/10 text-red-300 border border-red-500/20'
                            : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          u.isBlocked 
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {u.isBlocked ? 'Blocked' : 'Active'}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => setSelectedUser(u)}
                            className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer border-none"
                            title="View Profile Details"
                          >
                            <Eye size={16} />
                          </button>
                          {u.role !== 'Admin' && (
                            <>
                              <button 
                                onClick={() => handleToggleBlock(u.id)}
                                className={`p-1.5 rounded border-none transition-colors cursor-pointer ${
                                  u.isBlocked 
                                    ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white' 
                                    : 'bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white'
                                }`}
                                title={u.isBlocked ? 'Unblock User' : 'Block User'}
                              >
                                <ShieldAlert size={16} />
                              </button>
                              <button 
                                onClick={() => handleDeleteUser(u.id)}
                                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-colors cursor-pointer border-none"
                                title="Delete User"
                              >
                                <UserMinus size={16} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Profile Card Drawer */}
        {selectedUser ? (
          <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6 animate-fade-in">
            <div className="flex justify-between items-start">
              <h3 className="font-display font-bold text-white text-lg">User Profile</h3>
              <button 
                onClick={() => setSelectedUser(null)}
                className="text-xs font-semibold text-purple-400 hover:underline bg-transparent border-none cursor-pointer"
              >
                Close details
              </button>
            </div>
            
            <div className="text-center space-y-2">
              <img 
                src={selectedUser.profilePicture} 
                alt={selectedUser.username} 
                className="w-20 h-20 rounded-full mx-auto bg-black/40 border border-purple-500/30 p-1" 
              />
              <h4 className="font-display text-xl font-bold text-white">@{selectedUser.username}</h4>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                selectedUser.role === 'Captain' ? 'bg-blue-500/20 text-blue-300' : 'bg-emerald-500/20 text-emerald-300'
              }`}>
                {selectedUser.role}
              </span>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Email:</span>
                <span className="text-white font-semibold">{selectedUser.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Phone:</span>
                <span className="text-white font-semibold">{selectedUser.phone || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className={selectedUser.isBlocked ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                  {selectedUser.isBlocked ? 'Blocked' : 'Active'}
                </span>
              </div>

              {selectedUser.role === 'Captain' && (
                <div className="mt-4 p-3 bg-black/40 rounded-lg border border-purple-500/10 space-y-2">
                  <p className="text-xs font-bold text-purple-300 uppercase">Captain Roster</p>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Team:</span>
                    <span className="text-white font-bold">{selectedUser.teamName || 'None'}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Game Spec:</span>
                    <span className="text-white font-bold">{selectedUser.gameSpecialization || 'None'}</span>
                  </div>
                </div>
              )}

              {selectedUser.role === 'Player' && (
                <div className="mt-4 p-3 bg-black/40 rounded-lg border border-purple-500/10 space-y-2">
                  <p className="text-xs font-bold text-purple-300 uppercase">Player Status</p>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Roster Team:</span>
                    <span className="text-white font-bold">{selectedUser.teamName || 'Free Agent'}</span>
                  </div>
                </div>
              )}
            </div>

            {selectedUser.role !== 'Admin' && (
              <button
                onClick={() => handleToggleBlock(selectedUser.id)}
                className={`w-full py-2.5 rounded-lg text-xs font-bold cursor-pointer border-none transition-colors ${
                  selectedUser.isBlocked 
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white' 
                    : 'bg-amber-600 hover:bg-amber-500 text-white'
                }`}
              >
                {selectedUser.isBlocked ? 'Unblock Account' : 'Suspend Account'}
              </button>
            )}
          </div>
        ) : (
          <div className="p-6 rounded-xl border border-white/5 border-dashed text-center text-gray-500 py-12">
            Click view icon in the table to display full user card credentials.
          </div>
        )}

      </div>
    </div>
  );
};

export default Players;
