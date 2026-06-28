import React, { useState, useEffect, useRef } from 'react';
import { Shield, Sparkles, Trophy, Zap, Star, Target } from 'lucide-react';

const AnimatedCounter = ({ end, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const step = end / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 25);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toString();
  };

  return <span ref={ref}>{formatNumber(count)}{suffix}</span>;
};

const Home = ({ setView }) => {
  return (
    <div className="pt-20 min-h-screen bg-[#0B1020] particle-bg">
      {/* HERO SECTION — Full viewport, futuristic with 3D shapes */}
      <section id="hero" className="relative py-24 px-6 overflow-hidden flex flex-col items-center text-center justify-center min-h-[85vh]">
        
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.15),transparent_70%)]" />
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" style={{ animation: 'orbFloat1 15s ease-in-out infinite' }} />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" style={{ animation: 'orbFloat2 18s ease-in-out infinite' }} />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px]" style={{ background: 'rgba(217, 70, 239, 0.06)', animation: 'orbFloat1 20s ease-in-out infinite reverse' }} />
        </div>

        {/* Floating Geometric Shapes */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Hexagons */}
          <div className="geo-shape geo-hex" style={{ top: '12%', left: '8%', animationDelay: '0s' }} />
          <div className="geo-shape geo-hex" style={{ top: '65%', right: '10%', animationDelay: '4s', width: '45px', height: '45px' }} />
          <div className="geo-shape geo-hex" style={{ bottom: '20%', left: '15%', animationDelay: '8s', width: '35px', height: '35px', borderColor: 'rgba(0, 242, 254, 0.1)' }} />
          
          {/* Diamonds */}
          <div className="geo-shape geo-diamond" style={{ top: '20%', right: '18%', animationDelay: '2s' }} />
          <div className="geo-shape geo-diamond" style={{ top: '55%', left: '5%', animationDelay: '5s', width: '25px', height: '25px' }} />
          <div className="geo-shape geo-diamond" style={{ bottom: '30%', right: '25%', animationDelay: '7s', width: '30px', height: '30px', borderColor: 'rgba(217, 70, 239, 0.08)' }} />
          
          {/* Circles */}
          <div className="geo-shape geo-circle" style={{ top: '30%', left: '20%', animationDelay: '1s' }} />
          <div className="geo-shape geo-circle" style={{ top: '45%', right: '15%', animationDelay: '3s', width: '15px', height: '15px' }} />
          <div className="geo-shape geo-circle" style={{ bottom: '15%', left: '35%', animationDelay: '6s', width: '25px', height: '25px' }} />
          <div className="geo-shape geo-circle" style={{ top: '10%', right: '30%', animationDelay: '9s' }} />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto animate-fade-in">
          {/* Holographic Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-semibold mb-8 holo-shine" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.12), rgba(0, 242, 254, 0.08))' }}>
            <Sparkles size={16} className="text-[#00f2fe]" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 242, 254, 0.6))' }} />
            <span style={{ 
              background: 'linear-gradient(90deg, #00f2fe, #a78bfa, #d946ef)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.1em'
            }}>THE NEXT GENERATION GAMING PLATFORM</span>
          </div>

          {/* Giant Headline with 3D feel */}
          <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight" style={{ textShadow: '0 4px 30px rgba(0, 0, 0, 0.3)' }}>
            Play. Compete.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00f2fe 0%, #a78bfa 30%, #d946ef 60%, #ff4081 100%)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'textGradientShift 4s ease-in-out infinite',
              filter: 'drop-shadow(0 0 20px rgba(217, 70, 239, 0.3))'
            }}>Win.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join the ultimate decentralized tournament arena. Build your dream team, play your favorite titles, climb the leaderboards, and claim cash rewards.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setView('register')}
              className="btn-primary py-4 px-8 text-base"
              style={{ boxShadow: '0 0 25px rgba(124, 58, 237, 0.4), 0 0 50px rgba(124, 58, 237, 0.15)' }}
            >
              <span>Build Your Team</span>
              <Shield size={18} />
            </button>
            <button 
              onClick={() => setView('login')}
              className="btn-secondary py-4 px-8 text-base"
            >
              <span>View Tournaments</span>
              <Trophy size={18} />
            </button>
          </div>
        </div>

        {/* Floating Stat Banner — 3D Glass Card */}
        <div className="relative z-10 max-w-5xl mx-auto w-full mt-20">
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl glass-v2 holo-shine"
            style={{ 
              animation: 'scaleIn 0.8s ease-out forwards',
              animationDelay: '0.3s',
              opacity: 0
            }}
          >
            {/* Stat 1 */}
            <div className="text-center p-4 relative" style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Zap size={14} className="text-[#00f2fe]" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 242, 254, 0.5))' }} />
              </div>
              <h3 className="text-3xl font-extrabold text-white font-display">
                <AnimatedCounter end={12} suffix="K+" />
              </h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Active Players</p>
            </div>
            
            {/* Stat 2 */}
            <div className="text-center p-4 relative" style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Target size={14} className="text-purple-400" style={{ filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))' }} />
              </div>
              <h3 className="text-3xl font-extrabold font-display" style={{ color: '#a78bfa' }}>
                <AnimatedCounter end={450} suffix="+" />
              </h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Teams Formed</p>
            </div>
            
            {/* Stat 3 */}
            <div className="text-center p-4 relative" style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Star size={14} className="text-[#00f2fe]" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 242, 254, 0.5))' }} />
              </div>
              <h3 className="text-3xl font-extrabold text-white font-display">
                $<AnimatedCounter end={25} suffix="K+" />
              </h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Cash Distributed</p>
            </div>
            
            {/* Stat 4 */}
            <div className="text-center p-4">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Trophy size={14} className="text-purple-400" style={{ filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))' }} />
              </div>
              <h3 className="text-3xl font-extrabold font-display" style={{ color: '#a78bfa' }}>
                <AnimatedCounter end={1500} suffix="+" />
              </h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Daily Matches</p>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Home;
