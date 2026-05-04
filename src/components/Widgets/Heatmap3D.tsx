/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export const Heatmap3D: React.FC = () => {
  // Generate mock data for the last 4 weeks
  const weeks = 4;
  const days = 7;
  const data = Array.from({ length: weeks * days }, () => Math.random());

  return (
    <div className="bg-white rounded-[40px] border border-[#d9d3c1] p-8 shadow-sm">
      <h3 className="text-[10px] font-sans font-black uppercase tracking-[0.2em] text-accent/40 mb-8">Flusso Dinamico • Settimana 12</h3>
      <div className="grid grid-cols-7 gap-3">
        {data.map((value, i) => (
          <div key={i} className="flex flex-col items-center justify-end h-20">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${Math.max(value * 100, 15)}%` }}
              transition={{ delay: i * 0.02, type: "spring", stiffness: 100 }}
              className="w-full rounded-t-lg"
              style={{
                background: value > 0.6 ? '#5a7d7c' : '#8fb0a9',
                opacity: 0.3 + (value * 0.7),
                boxShadow: value > 0.8 ? '0 10px 20px rgba(90, 125, 124, 0.2)' : 'none'
              }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-6 text-[10px] uppercase font-sans font-black tracking-widest text-ink/20">
        <span>Settimana 1</span>
        <span>Oggi</span>
      </div>
    </div>
  );
};
