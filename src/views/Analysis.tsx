/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heatmap3D } from '../components/Widgets/Heatmap3D';
import { motion } from 'motion/react';
import { BarChart2, TrendingUp, Calendar } from 'lucide-react';

export const Analysis: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-24 px-6 max-w-7xl mx-auto space-y-12">
      <header>
        <h1 className="text-5xl font-serif italic font-black text-ink-dark tracking-tight">Il Tempio delle Analisi</h1>
        <p className="text-accent italic text-lg">La tua saggezza cresce ad ogni task completato.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <Heatmap3D />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard icon={<TrendingUp className="text-accent" />} label="Crescita" value="+15%" desc="Ripetto a scorsa sett." />
            <StatCard icon={<Calendar className="text-[#f27d26]" />} label="Streak Media" value="8.4 gg" desc="Miglioramento costante" />
            <StatCard icon={<BarChart2 className="text-indigo-500" />} label="Efficienza" value="92%" desc="Task completati" />
          </div>
        </div>

        {/* Insight Table */}
        <div className="lg:col-span-4 bg-white rounded-[40px] border border-[#d9d3c1] p-8 shadow-sm">
          <h3 className="text-[10px] font-sans font-black uppercase tracking-[0.2em] text-accent/40 mb-6">Insight Rapidi</h3>
          <div className="space-y-6">
            <InsightRow label="Idratazione" trend={[0.2, 0.5, 0.8, 0.4, 0.9]} status="In crescita" color="#5a7d7c" />
            <InsightRow label="Lettura" trend={[0.8, 0.7, 0.9, 1.0, 0.8]} status="Stabile" color="#2d3a3a" />
            <InsightRow label="Focus" trend={[0.1, 0.2, 0.4, 0.3, 0.5]} status="Ripresa" color="#f27d26" />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, desc }: any) => (
  <div className="bg-white rounded-[32px] border border-[#d9d3c1] p-6 shadow-sm">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-paper rounded-lg">{icon}</div>
      <span className="text-[10px] font-sans font-black uppercase tracking-widest text-ink/30">{label}</span>
    </div>
    <div className="text-3xl font-mono font-bold text-ink-dark mb-1">{value}</div>
    <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-ink/20">{desc}</div>
  </div>
);

const InsightRow = ({ label, trend, status, color }: any) => (
  <div className="flex items-center justify-between py-3 border-b border-[#f9f7f2]">
    <div>
      <div className="text-sm font-serif font-black italic text-ink-dark">{label}</div>
      <div className="text-[10px] font-sans font-black text-accent/40 uppercase tracking-widest mt-0.5">{status}</div>
    </div>
    <div className="flex items-end gap-1 h-8">
      {trend.map((v: number, i: number) => (
        <motion.div 
          key={i} 
          initial={{ height: 0 }}
          animate={{ height: `${v * 100}%` }}
          className="w-2 rounded-t-sm" 
          style={{ backgroundColor: color, opacity: 0.2 + (v * 0.8) }}
        />
      ))}
    </div>
  </div>
);
