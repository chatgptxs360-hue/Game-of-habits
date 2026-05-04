/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SkillTree } from '../components/Widgets/SkillTree';
import { Trophy, Star, Shield, ArrowUpRight } from 'lucide-react';

const MOCK_BADGES = [
  { id: '1', title: 'Early Bird', icon: '🌅', color: 'from-orange-500 to-yellow-500' },
  { id: '2', title: 'Hydra Master', icon: '💧', color: 'from-blue-500 to-cyan-500' },
  { id: '3', title: 'Zen Spirit', icon: '🧘', color: 'from-purple-500 to-pink-500' },
];

export const Profile: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-40 px-6 max-w-7xl mx-auto space-y-16">
      <header className="flex flex-col md:flex-row items-center gap-12 border-b border-[#d9d3c1] pb-16">
        <div className="relative">
          <div className="w-40 h-40 rounded-full border-2 border-[#d9d3c1] p-2 bg-white shadow-xl">
            <div className="w-full h-full rounded-full bg-paper flex items-center justify-center text-6xl shadow-inner">
              🦸
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-ink-dark text-white flex items-center justify-center font-bold text-lg border-4 border-paper shadow-lg">
            5
          </div>
        </div>
        
        <div className="text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
             <h1 className="text-5xl font-serif italic font-black text-ink-dark tracking-tight">Pioniere dell'Isola</h1>
             <div className="px-4 py-1 bg-accent-soft/20 text-accent text-[10px] uppercase font-black tracking-widest rounded-full self-center md:self-auto">Eroe Novizio</div>
          </div>
          <p className="text-accent italic text-lg mb-8">Membro della Gilda dei Cercatori dal Maggio 2026</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <StatsBadge icon={<Star className="w-4 h-4" />} label="Prestigio" value="Silver III" />
            <StatsBadge icon={<Shield className="w-4 h-4" />} label="Scudi Totali" value="45" />
            <StatsBadge icon={<Trophy className="w-4 h-4" />} label="Quest" value="128" />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Skill Tree Section */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-8">
          <h2 className="text-[10px] font-sans font-black uppercase tracking-[0.3em] text-accent/40">Albero delle Abilità</h2>
          <div className="bg-ink-dark rounded-[48px] p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <SkillTree progress={{ vitality: 0.8, focus: 0.5, energy: 0.4, spirit: 0.9 }} />
              <div className="mt-12 text-center">
                <button className="bg-white/10 hover:bg-white text-white hover:text-ink-dark px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all inline-flex items-center gap-2 border border-white/10">
                  Potenzia Eroe <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 border border-white/5 rounded-full" />
          </div>
        </div>

        {/* Badges Section */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-10">
          <section className="space-y-6">
            <h2 className="text-[10px] font-sans font-black uppercase tracking-[0.3em] text-accent/40">Collezione Badge</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {MOCK_BADGES.map((badge) => (
                <motion.div
                  key={badge.id}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-[32px] border border-[#d9d3c1] p-8 flex flex-col items-center justify-center text-center gap-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div className={`w-20 h-20 rounded-full bg-paper flex items-center justify-center text-4xl shadow-inner border border-[#f3f0e8]`}>
                    {badge.icon}
                  </div>
                  <div className="font-serif font-black italic text-ink-dark">{badge.title}</div>
                </motion.div>
              ))}
              <div className="bg-paper/30 border-2 border-dashed border-[#d9d3c1] rounded-[32px] flex flex-col items-center justify-center p-8 opacity-40">
                <div className="text-2xl">🔒</div>
                <div className="text-[10px] mt-3 font-sans font-black uppercase tracking-widest">In Arrivo</div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-[10px] font-sans font-black uppercase tracking-[0.3em] text-accent/40">Equipaggiamento</h2>
            <div className="bg-white rounded-[40px] border border-[#d9d3c1] p-16 flex flex-col items-center justify-center opacity-40 text-center gap-4 italic text-accent">
              <div className="w-16 h-16 rounded-full border border-accent/20 flex items-center justify-center text-2xl">🎒</div>
              Nessun oggetto equipaggiato. <br/> Visita il Bazaar nella Taverna per sbloccare nuovi item.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const StatsBadge = ({ icon, label, value }: any) => (
  <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-[24px] border border-[#d9d3c1] shadow-sm">
    <div className="p-2 bg-paper rounded-xl text-accent">{icon}</div>
    <div className="flex flex-col">
      <span className="text-[10px] font-sans font-black uppercase tracking-widest opacity-30 leading-none">{label}</span>
      <span className="text-lg font-mono font-bold text-ink-dark">{value}</span>
    </div>
  </div>
);
