/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Book, Heart } from 'lucide-react';
import { cn } from '../../lib/utils';

const SKILLS = [
  { id: 'vitality', label: 'Vitalità', icon: <Heart />, color: 'text-accent', pos: { x: 0, y: -80 } },
  { id: 'focus', label: 'Focus', icon: <Book />, color: 'text-streak-orange', pos: { x: 80, y: 0 } },
  { id: 'energy', label: 'Energia', icon: <Zap />, color: 'text-indigo-300', pos: { x: 0, y: 80 } },
  { id: 'spirit', label: 'Spirito', icon: <Shield />, color: 'text-teal-300', pos: { x: -80, y: 0 } },
];

export const SkillTree: React.FC<{ progress: Record<string, number> }> = ({ progress }) => {
  return (
    <div className="relative w-full aspect-square max-w-[300px] mx-auto flex items-center justify-center">
      {/* Spider Web Background */}
      <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="-100 -100 200 200">
        {[20, 40, 60, 80].map(r => (
          <circle key={r} cx="0" cy="0" r={r} fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" />
        ))}
        <path d="M0,-100 L0,100 M-100,0 L100,0" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" />
      </svg>

      {/* Progress Polygon */}
      <svg className="absolute inset-0 w-full h-full" viewBox="-100 -100 200 200">
        <defs>
          <linearGradient id="polyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8fb0a9" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#5a7d7c" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          d={`M 0,${-80 * (progress.vitality || 0.1)} 
             L ${80 * (progress.focus || 0.1)},0 
             L 0,${80 * (progress.energy || 0.1)} 
             L ${-80 * (progress.spirit || 0.1)},0 Z`}
          fill="url(#polyGrad)"
          stroke="#8fb0a9"
          strokeWidth="1.5"
        />
      </svg>

      {/* Icons/Nodes */}
      {SKILLS.map(skill => (
        <motion.div
          key={skill.id}
          style={{ x: skill.pos.x, y: skill.pos.y }}
          className="absolute p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-white/80"
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
        >
          <div className={cn("w-5 h-5", skill.color)}>{skill.icon}</div>
          <div className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-sans font-black uppercase tracking-[0.2em] opacity-40">
            {skill.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
