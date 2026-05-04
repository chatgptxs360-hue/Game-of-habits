/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Island } from '../components/Island/Island';
import { Avatar } from '../components/Avatar/Avatar';
import { HabitCard } from '../components/Widgets/HabitCard';
import { UserProfile, Habit } from '../types';
import { Droplet, ShieldCheck, Zap } from 'lucide-react';

const MOCK_PROFILE: UserProfile = {
  uid: '1',
  displayName: 'Pioniere',
  lumines: 1250,
  shields: 2,
  avatar: {
    level: 5,
    exp: 450,
    nextLevelExp: 1000,
    equipment: {},
    stats: { strength: 65, intelligence: 42, wisdom: 88, charisma: 30 }
  },
  island: {
    bloomLevel: 65,
    weather: 'sunny',
    unlockedElements: ['tree_1']
  },
  skillTree: {}
};

const MOCK_HABITS: Habit[] = [
  {
    id: '1',
    name: 'Idratazione',
    description: "Bevi 2 litri d'acqua oggi",
    type: 'health',
    frequency: 'daily',
    goal: 2000,
    currentValue: 1200,
    unit: 'ml',
    streak: 12,
    icon: '💧'
  },
  {
    id: '2',
    name: 'Lettura',
    description: 'Leggi almeno 20 pagine',
    type: 'mindfulness',
    frequency: 'daily',
    goal: 20,
    currentValue: 5,
    unit: 'pagine',
    streak: 5,
    icon: '📖'
  }
];

export const Home: React.FC = () => {
  const [profile] = useState<UserProfile>(MOCK_PROFILE);
  const [habits, setHabits] = useState<Habit[]>(MOCK_HABITS);

  const handleCompleteTask = (id: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        return { ...h, currentValue: Math.min(h.currentValue + 200, h.goal) };
      }
      return h;
    }));
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Visual Header */}
      <Island state={profile.island} />

      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-20 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Avatar & Stats */}
          <div className="lg:col-span-4 space-y-6">
            <Avatar state={profile.avatar} />
            
            <div className="bg-white rounded-[32px] border border-[#d9d3c1] p-8 shadow-sm">
              <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.2em] text-accent/40 mb-6">Risorse & Inventario</h4>
              <div className="flex flex-wrap gap-4">
                <ResourceBadge icon={<Droplet className="w-4 h-4 text-accent" />} label="Gocce" value={profile.lumines} />
                <ResourceBadge icon={<ShieldCheck className="w-4 h-4 text-streak-orange" />} label="Scudi" value={profile.shields} />
              </div>
            </div>
          </div>

          {/* Right Column: Daily Quests */}
          <div className="lg:col-span-8 space-y-8">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-5xl font-serif font-black tracking-tight text-ink-dark italic">Daily Quests</h2>
                <p className="text-accent italic text-lg decoration-accent/30 decoration-wavy underline-offset-8">Il tuo ecosistema di crescita</p>
              </div>
              <div className="bg-white px-5 py-3 rounded-full border border-[#d9d3c1] shadow-sm flex items-center gap-3">
                <span className="text-[10px] font-sans font-black uppercase tracking-widest opacity-30">Reset tra</span>
                <span className="font-mono font-bold text-ink">24:45:12</span>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {habits.map(habit => (
                <HabitCard 
                  key={habit.id} 
                  habit={habit} 
                  onComplete={handleCompleteTask} 
                />
              ))}
            </div>

            {/* Artistic CTA */}
            <div className="bg-ink-dark rounded-[40px] p-10 text-white relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="text-2xl font-serif font-bold italic mb-2">Espandi l'Isola</h3>
                  <p className="text-white/60 mb-6 max-w-md">Sblocca nuove skill nel Profilo per tracciare attività meditative, sportive e creative.</p>
                  <button className="bg-accent-soft hover:bg-white hover:text-ink-dark text-white px-6 py-2 rounded-full font-sans font-black text-[10px] uppercase tracking-widest transition-all">
                    Esplora Skill Tree
                  </button>
               </div>
               <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-white/10 rounded-full" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const ResourceBadge = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
  <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
    {icon}
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold leading-none opacity-40">{label}</span>
      <span className="text-sm font-mono font-bold leading-tight">{value}</span>
    </div>
  </div>
);
