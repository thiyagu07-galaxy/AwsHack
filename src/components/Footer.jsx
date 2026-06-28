import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0b0f19] border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-extrabold text-xl tracking-wider text-neon text-white">
            GAMEVERSE
          </span>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Gameverse Inc. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 flex-wrap justify-center">
          <a href="#about" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors no-underline">About</a>
          <a href="#support" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors no-underline">Support</a>
          <a href="#terms" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors no-underline">Terms of Service</a>
          <a href="#privacy" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors no-underline">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
