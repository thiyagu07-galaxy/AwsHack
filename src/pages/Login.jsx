import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Mail, Lock, AlertTriangle } from 'lucide-react';

const Login = ({ setView }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Player');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password, role);
      setView(user.role.toLowerCase());
    } catch (err) {
      setError(err.message || "Failed to log in. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen flex items-center justify-center px-4 relative overflow-hidden particle-bg">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" style={{ animation: 'orbFloat1 15s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" style={{ animation: 'orbFloat2 18s ease-in-out infinite' }} />
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="geo-shape geo-hex" style={{ top: '15%', left: '10%', animationDelay: '0s' }} />
        <div className="geo-shape geo-diamond" style={{ top: '25%', right: '12%', animationDelay: '3s' }} />
        <div className="geo-shape geo-circle" style={{ bottom: '20%', left: '20%', animationDelay: '5s' }} />
        <div className="geo-shape geo-hex" style={{ bottom: '30%', right: '15%', animationDelay: '7s', width: '40px', height: '40px' }} />
      </div>

      {/* Holographic Form Card */}
      <div className="w-full max-w-md form-card-holo relative z-10 animate-fade-in" style={{ background: 'rgba(15, 19, 34, 0.95)', boxShadow: '0 0 40px rgba(0, 242, 254, 0.06), 0 20px 60px rgba(0, 0, 0, 0.5)' }}>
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
            }}>GAMER AUTHENTICATION</h2>
            <p className="text-xs text-gray-400 mt-2">Verify your credentials to enter the arena</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div className="form-group">
              <label className="form-label">Sign in as</label>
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

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="input-with-icon">
                <Mail className="input-icon" size={18} />
                <input
                  type="email"
                  required
                  placeholder="e.g. player@gameverse.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-cyber-submit mt-6"
            >
              {loading ? (
                <span>Entering Hub...</span>
              ) : (
                <span>Enter Hub</span>
              )}
            </button>
          </form>

          {/* Footer Links Row */}
          <div className="flex justify-between items-center text-xs mt-6 px-1">
            <button 
              type="button" 
              onClick={() => alert("Password reset link simulated. In production, this forwards a token.")} 
              className="text-[#00f2fe] hover:underline font-bold bg-transparent border-none cursor-pointer"
            >
              Forgot Password?
            </button>
            <span className="text-gray-500">
              New gamer?{' '}
              <button 
                onClick={() => setView('register')}
                className="text-[#d946ef] hover:underline font-bold bg-transparent border-none cursor-pointer"
              >
                Sign Up
              </button>
            </span>
          </div>

          {/* Credentials Info */}
          <div className="mt-8 pt-4 border-t border-white/5 text-center" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)' }}>
            <p>
              Demo credentials: <code className="text-purple-400">admin@gameverse.com</code> (admin) or <code className="text-purple-400">captain1@gameverse.com</code> / <code className="text-purple-400">player1@gameverse.com</code> (pwd: <code className="text-purple-400">password</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
