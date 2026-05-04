/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Swords, MessageSquare, Flame } from 'lucide-react';

const LEADERBOARD = [
  { name: 'Aura', level: 12, streak: 45, score: 8900 },
  { name: 'Krono', level: 10, streak: 32, score: 7200 },
  { name: 'Tu (Pioniere)', level: 5, streak: 12, score: 1250, isUser: true },
  { name: 'Lia', level: 8, streak: 18, score: 3400 },
];

export const Social: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-40 px-6 max-w-7xl mx-auto space-y-12">
      <header>
        <h1 className="text-5xl font-serif italic font-black text-ink-dark tracking-tight">La Taverna delle Leggende</h1>
        <p className="text-accent italic text-lg">Incontra altri pionieri e unite le forze nelle World Quests.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* World Boss Banner */}
        <div className="lg:col-span-12 bg-white rounded-[40px] border border-[#d9d3c1] p-10 flex flex-col md:flex-row items-center gap-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
          
          <div className="w-28 h-28 rounded-full bg-streak-orange/10 flex items-center justify-center text-6xl shadow-inner border border-streak-orange/20">👹</div>
          
          <div className="flex-1 text-center md:text-left z-10">
            <h2 className="text-3xl font-serif font-black italic text-ink-dark mb-3">Gigante dello Stress</h2>
            <p className="text-ink/60 mb-6 max-w-xl italic">Abbiamo bisogno di 10.000 minuti di meditazione totali per sconfiggerlo. Il clima dell'isola dipende da noi.</p>
            <div className="w-full h-2 bg-paper rounded-full overflow-hidden mb-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '75.5%' }}
                className="h-full bg-accent"
              />
            </div>
            <div className="text-[10px] font-sans font-black uppercase tracking-widest text-accent/40">7.550 / 10.000 Minuti</div>
          </div>
          
          <button className="bg-ink-dark text-white px-8 py-4 rounded-[20px] font-sans font-black text-xs uppercase tracking-widest transition-all hover:scale-105 hover:bg-accent flex items-center gap-3 shadow-xl">
            <Swords className="w-5 h-5" />
            Contribuisci
          </button>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[40px] border border-[#d9d3c1] p-10 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-serif font-bold italic flex items-center gap-3">
                <Trophy className="text-streak-orange w-6 h-6" />
                Leghe Locali
              </h3>
              <div className="px-4 py-1.5 bg-[#e8e4d9] text-ink/40 text-[10px] uppercase font-sans font-black tracking-widest rounded-full border border-[#d9d3c1]">Lega di Bronzo</div>
            </div>
            
            <div className="space-y-4">
              {LEADERBOARD.sort((a, b) => b.score - a.score).map((player, i) => (
                <div 
                  key={player.name}
                  className={cn(
                    "flex items-center gap-6 p-6 rounded-[24px] transition-all",
                    player.isUser ? "bg-paper ring-1 ring-[#d9d3c1] shadow-sm scale-102" : "hover:bg-[#fcfbf9]"
                  )}
                >
                  <div className="w-6 font-mono font-bold text-ink/20 text-center text-sm">{i + 1}</div>
                  <div className="w-12 h-12 rounded-full border-2 border-paper flex items-center justify-center text-2xl bg-white shadow-sm">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : '👤'}
                  </div>
                  <div className="flex-1">
                    <div className="font-serif font-black italic text-lg text-ink-dark">{player.name}</div>
                    <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-accent/40">Livello {player.level}</div>
                  </div>
                  <div className="flex items-center gap-2 text-streak-orange">
                    <Flame className="w-5 h-5 fill-current" />
                    <span className="font-mono text-lg font-bold">{player.streak}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Chat */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-[40px] border border-[#d9d3c1] p-10 shadow-sm">
            <h3 className="text-[10px] font-sans font-black uppercase tracking-[0.2em] text-accent/40 mb-8 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Sussurri dalla Taverna
            </h3>
            <div className="space-y-6">
              <ActivityItem user="Krono" action="ha completato 'Allenamento Intenso'" time="2m fa" />
              <ActivityItem user="Lia" action="ha sbloccato 'Ali del Mattino'" time="5m fa" />
              <ActivityItem user="Aura" action="è salita al livello 12!" time="12m fa" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActivityItem = ({ user, action, time }: any) => (
  <div className="text-sm border-l-2 border-white/10 pl-4 py-1">
    <span className="font-bold">{user}</span> <span className="text-white/60">{action}</span>
    <div className="text-[10px] text-white/20 uppercase font-bold mt-1">{time}</div>
  </div>
);

function cn(...inputs: any) {
  return inputs.filter(Boolean).join(' ');
}
