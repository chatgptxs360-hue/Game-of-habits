/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Habit } from '../../types';
import { ProgressRing } from './ProgressRing';
import { Flame, CheckCircle2, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface HabitCardProps {
  habit: Habit;
  onComplete: (id: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onComplete }) => {
  const progress = habit.currentValue / habit.goal;
  const isCompleted = progress >= 1;

  const typeStyles = {
    health: "bg-[#e6f0f0] border-[#8fb0a9] text-[#5a7d7c]",
    productivity: "bg-[#f2f4f8] border-indigo-200 text-indigo-600",
    mindfulness: "bg-[#fdf2f8] border-pink-200 text-pink-600",
    social: "bg-[#fff7ed] border-orange-200 text-orange-600",
  };

  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      className={cn(
        "group relative p-6 bg-white rounded-[32px] border border-[#d9d3c1] shadow-sm transition-all duration-300",
        isCompleted && "opacity-60"
      )}
    >
      <div className="flex items-center gap-6">
        <ProgressRing 
          progress={Math.min(progress, 1)} 
          size={70} 
          strokeWidth={6}
          color={isCompleted ? "#5a7d7c" : "#2d3a3a"}
        >
          <span className="text-xl">{habit.icon}</span>
        </ProgressRing>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-serif font-black text-lg text-ink-dark">{habit.name}</h3>
            <div className="flex items-center gap-1 text-streak-orange font-sans text-xs font-black tracking-widest uppercase">
              <Flame className="w-4 h-4 fill-current" />
              {habit.streak}
            </div>
          </div>
          <p className="text-sm italic text-ink/60 mb-4">{habit.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-40">
              {habit.currentValue} / {habit.goal} {habit.unit}
            </div>
            
            {!isCompleted ? (
              <button 
                onClick={() => onComplete(habit.id)}
                className="flex items-center gap-2 px-4 py-2 bg-paper hover:bg-[#e8e4d9] rounded-full text-[10px] font-sans font-black uppercase tracking-widest transition-colors border border-[#d9d3c1]"
              >
                Traccia
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest">
                Completato
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
