/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Book, Users } from 'lucide-react';
import { AvatarState } from '../../types';

interface AvatarProps {
  state: AvatarState;
}

export const Avatar: React.FC<AvatarProps> = ({ state }) => {
  const { level, stats } = state;

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-white rounded-[40px] border border-[#d9d3c1] shadow-sm w-full">
      <div className="relative">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-28 h-28 rounded-full bg-[#7a9c91] flex items-center justify-center border-[6px] border-[#f9f7f2] shadow-xl"
        >
          <span className="text-5xl">👤</span>
        </motion.div>
        <div className="absolute -bottom-2 -right-2 bg-ink-dark text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest font-sans border border-white/10 shadow-lg uppercase">
          LVL {level}
        </div>
      </div>

      <div className="w-full space-y-4">
        <StatRow icon={<Shield className="w-4 h-4 text-accent" />} label="Salute" value={stats.strength} color="#5a7d7c" />
        <StatRow icon={<Zap className="w-4 h-4 text-streak-orange" />} label="Focus" value={stats.intelligence} color="#f27d26" />
        <StatRow icon={<Book className="w-4 h-4 text-blue-400" />} label="Saggezza" value={stats.wisdom} color="#60a5fa" />
        <StatRow icon={<Users className="w-4 h-4 text-pink-400" />} label="Carisma" value={stats.charisma} color="#f472b6" />
      </div>
    </div>
  );
};

const StatRow = ({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: number, color: string }) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-[10px] font-sans font-black uppercase tracking-widest text-ink/40">{label}</span>
      </div>
      <span className="text-xs font-mono font-bold text-ink/60">{value}</span>
    </div>
    <div className="h-1 bg-paper rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(value, 100)}%` }}
        style={{ backgroundColor: color }}
        className="h-full opacity-60"
      />
    </div>
  </div>
);
