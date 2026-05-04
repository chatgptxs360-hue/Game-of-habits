/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Sun, CloudRain, Wind } from 'lucide-react';
import { cn } from '../../lib/utils';
import { IslandState } from '../../types';

interface IslandProps {
  state: IslandState;
}

export const Island: React.FC<IslandProps> = ({ state }) => {
  const { bloomLevel, weather, unlockedElements } = state;

  return (
    <div className={cn(
      "relative w-full h-[60vh] flex items-center justify-center overflow-hidden transition-colors duration-1000",
      weather === 'sunny' ? "atmosphere-sunny" : "atmosphere-foggy"
    )}>
      {/* Background Atmosphere Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {weather === 'sunny' && (
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-20 right-20 w-32 h-32 bg-orange-500/20 blur-3xl rounded-full" 
          />
        )}
      </div>

      {/* The Core Island */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-64 h-64 md:w-96 md:h-96"
      >
        {/* Floating Base */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          {/* Island Landmass (Artistic Style) */}
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
            <defs>
              <linearGradient id="islandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={bloomLevel > 50 ? "#7a9c91" : "#d9d3c1"} />
                <stop offset="100%" stopColor={bloomLevel > 50 ? "#94b5a6" : "#e8e4d9"} />
              </linearGradient>
            </defs>
            <path 
              d="M20,100 Q20,150 100,150 Q180,150 180,100 Q180,50 100,50 Q20,50 20,100" 
              fill="url(#islandGradient)" 
              stroke="white"
              strokeWidth="2"
            />
            
            {/* Artistic Growth Elements */}
            {bloomLevel > 30 && (
              <motion.path 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                d="M100,80 Q95,60 100,40 Q105,60 100,80"
                fill="#5a7d7c" 
              />
            )}
            {bloomLevel > 70 && (
              <motion.circle 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                cx="140" cy="90" r="12" fill="#f27d26" 
                stroke="white"
                strokeWidth="2"
              />
            )}
          </svg>

          {/* Floating Indicators - Paper Style */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <AnimatePresence mode="wait">
              <motion.div 
                key={weather}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="px-4 py-2 bg-white rounded-full border border-[#e8e4d9] shadow-sm text-xs font-sans font-bold uppercase tracking-widest text-accent flex items-center gap-2"
              >
                {weather === 'sunny' ? <Sun className="w-4 h-4 text-streak-orange" /> : <Cloud className="w-4 h-4 text-accent" />}
                {weather}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: "100%", 
              opacity: 0 
            }}
            animate={{ 
              y: "0%", 
              opacity: [0, 1, 0] 
            }}
            transition={{ 
              duration: 5 + Math.random() * 5, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
          />
        ))}
      </div>
    </div>
  );
};
