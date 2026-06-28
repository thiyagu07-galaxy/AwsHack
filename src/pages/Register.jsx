import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, AlertTriangle } from 'lucide-react';

const Register = ({ setView }) => {
  const { register, login } = useAuth();
  
  const [role, setRole] = useState('Player');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Captain additional fields
  const [teamName, setTeamName] = useState('');
  const [gameSpecialization, setGameSpecialization] = useState('BGMI');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const payload = {
      username,
      email,
      phone,
      password,
      role
    };

    if (role === 'Captain') {
      payload.teamName = teamName;
      payload.gameSpecialization = gameSpecialization;
    }

    try {
      await register(payload);
      const user = await login(email, password, role);
      setView(user.role.toLowerCase());
    } catch (err) {
      setError(err.message || "Failed to register. Username or email may already be in use.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen flex items-center justify-center px-4 relative overflow-hidden particle-bg">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" style={{ animation: 'orbFloat1 15s ease-in-out infinite' }} />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" style={{ animation: 'orbFloat2 18s ease-in-out infinite' }} />
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="geo-shape geo-hex" style={{ top: '10%', right: '8%', animationDelay: '0s' }} />
        <div className="geo-shape geo-diamond" style={{ bottom: '15%', left: '10%', animationDelay: '4s' }} />
        <div className="geo-shape geo-circle" style={{ top: '40%', left: '5%', animationDelay: '6s' }} />
      </div>

      {/* Holographic Form Card */}
      <div className="w-full max-w-lg form-card-holo relative z-10 animate-fade-in my-8" style={{ background: 'rgba(15, 19, 34, 0.95)', boxShadow: '0 0 40px rgba(0, 242, 254, 0.06), 0 20px 60px rgba(0, 0, 0, 0.5)' }}>
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold tracking-wider uppercase font-display" style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #00f2fe 50%, #a78bfa 100%)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'textGradientShift 4s ease-in-out infinite',
              letterSpacing: '0.05em'
            }}>GAMER REGISTRATION</h2>
            <p className="text-xs text-gray-400 mt-2">Create your credentials to join the arena</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Role Selection */}
            <div className="form-group">
              <label className="form-label">Select Your Role</label>
              <div className="grid grid-cols-3 gap-2">
                {['Player', 'Captain', 'Admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`role-btn ${role === r ? 'active' : ''}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Username */}
              <div className="form-group">
                <label className="form-label">Username</label>
                <div className="input-with-icon">
                  <User className="input-icon" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="shadow_stalker"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <Mail className="input-icon" size={18} />
                  <input
                    type="email"
                    required
                    placeholder="gamer@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-with-icon">
                <Phone className="input-icon" size={18} />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Captain Fields */}
            {role === 'Captain' && (
              <div className="p-4 rounded-xl border animate-fade-in mb-4" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.06), rgba(0, 242, 254, 0.03))', borderColor: 'rgba(124, 58, 237, 0.2)' }}>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ 
                  background: 'linear-gradient(90deg, #c084fc, #00f2fe)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '0.05em'
                }}>
                  Captain Credentials
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Team Name */}
                  <div className="form-group mb-0">
                    <label className="form-label">Team Name</label>
                    <div className="input-with-icon">
                      <User className="input-icon" size={18} />
                      <input
                        type="text"
                        required={role === 'Captain'}
                        placeholder="Team Valhalla"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Game Specialization */}
                  <div className="form-group mb-0">
                    <label className="form-label">Game Specialization</label>
                    <select
                      value={gameSpecialization}
                      onChange={(e) => setGameSpecialization(e.target.value)}
                      className="form-select text-sm h-[48px]"
                    >
                      <option value="BGMI">BGMI</option>
                      <option value="Free Fire">Free Fire</option>
                      <option value="Valorant">Valorant</option>
                      <option value="COD">COD Mobile</option>
                      <option value="FIFA">FIFA 24</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Password */}
              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-with-icon">
                  <Lock className="input-icon" size={18} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <div className="input-with-icon">
                  <Lock className="input-icon" size={18} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-cyber-submit mt-6"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <span>Register Account</span>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-8 text-center text-xs text-gray-500">
            <p>
              Already have an account?{' '}
              <button 
                onClick={() => setView('login')}
                className="text-[#d946ef] hover:underline font-bold bg-transparent border-none cursor-pointer"
              >
                Log in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
