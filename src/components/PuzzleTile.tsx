import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PuzzleTileProps {
  color: string;
  logo: string;
  name: string;
  description: string;
  expanded: boolean;
  onClick: () => void;
}

const PuzzleTile: React.FC<PuzzleTileProps> = ({ color, logo, name, description, expanded, onClick }) => {
  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`relative flex flex-col items-center justify-center cursor-pointer rounded-3xl shadow-2xl overflow-hidden border-2 border-white/10 group backdrop-blur-lg`}
      style={{
        background: expanded
          ? `linear-gradient(120deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.10) 100%), ${color}`
          : `linear-gradient(120deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%), ${color}`,
        minHeight: expanded ? 440 : 200,
        minWidth: expanded ? 440 : 200,
        flex: expanded ? 2 : 1,
        zIndex: expanded ? 20 : 1,
        boxShadow: expanded
          ? '0 12px 48px 0 rgba(0,0,0,0.25), 0 0 0 8px rgba(255,255,255,0.12)'
          : '0 4px 24px 0 rgba(0,0,0,0.12)',
        filter: expanded ? 'none' : 'blur(0px)',
        transition: 'filter 0.3s, box-shadow 0.3s',
      }}
      onClick={onClick}
      whileHover={{ scale: expanded ? 1.01 : 1.06, y: expanded ? -2 : -8 }}
    >
      {/* Logo Float */}
      <motion.div
        className={`absolute left-1/2 -translate-x-1/2 -top-10 z-20 w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/80 flex items-center justify-center shadow-2xl border-4 border-white/40 ${expanded ? 'scale-110' : 'scale-100'} transition-all duration-300`}
        layoutId={`logo-${name}`}
        style={{ boxShadow: '0 8px 32px 0 rgba(0,0,0,0.18)' }}
      >
        <img src={logo} alt={name + ' logo'} className="w-full h-full object-cover rounded-full" />
      </motion.div>
      {/* X Close Button */}
      <AnimatePresence>
        {expanded && (
          <motion.button
            key="close"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={e => { e.stopPropagation(); onClick(); }}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/80 text-black font-bold flex items-center justify-center shadow hover:bg-white/100 transition-all text-2xl"
            title="Kapat"
          >
            ×
          </motion.button>
        )}
      </AnimatePresence>
      {/* Watermark Logo (expanded) */}
      <AnimatePresence>
        {expanded && (
          <motion.img
            key="watermark"
            src={logo}
            alt="watermark"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.10, scale: 1.2 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            style={{ filter: 'blur(2px)' }}
          />
        )}
      </AnimatePresence>
      {/* Content */}
      <div className="flex flex-col items-center justify-center w-full h-full p-8 pt-24 relative z-10">
        <div className="text-2xl md:text-3xl font-extrabold text-white drop-shadow-lg mb-2 tracking-wide text-center">
          {name}
        </div>
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="desc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="text-lg md:text-xl text-white/90 text-center px-4 mb-4 mt-2"
            >
              {description}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {expanded && (
            <motion.button
              key="explore"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-4 px-8 py-2 bg-white/90 text-black font-semibold rounded-full shadow hover:bg-white transition-all duration-200 text-lg"
            >
              Keşfet
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] pointer-events-none rounded-3xl" />
      {/* Border highlight on hover/expand */}
      <div className={`absolute inset-0 rounded-3xl border-4 transition-all duration-300 ${expanded ? 'border-white/70' : 'border-transparent group-hover:border-white/30'}`}></div>
    </motion.div>
  );
};

export default PuzzleTile; 