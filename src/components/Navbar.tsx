/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Home as HomeIcon, BarChart2, Users, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: <HomeIcon />, label: 'Isola' },
    { id: 'stats', icon: <BarChart2 />, label: 'Analisi' },
    { id: 'social', icon: <Users />, label: 'Taverna' },
    { id: 'profile', icon: <User />, label: 'Profilo' },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 p-3 bg-[#e8e4d9] rounded-[32px] border border-[#d9d3c1] shadow-2xl">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-300",
                isActive ? "text-ink-dark" : "text-ink/40 hover:text-ink/60"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white shadow-sm rounded-2xl border border-white"
                  transition={{ type: "spring", duration: 0.6 }}
                />
              )}
              <span className="relative z-10 w-5 h-5">{tab.icon}</span>
              {isActive && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="relative z-10 text-[10px] font-sans font-black uppercase tracking-[0.2em] hidden md:block"
                >
                  {tab.label}
                </motion.span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
