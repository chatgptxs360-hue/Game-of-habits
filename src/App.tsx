/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Home } from './views/Home';
import { Analysis } from './views/Analysis';
import { Social } from './views/Social';
import { Profile } from './views/Profile';
import { Navbar } from './components/Navbar';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="relative min-h-screen bg-paper overflow-x-hidden text-ink">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'home' && <Home />}
          {activeTab === 'stats' && <Analysis />}
          {activeTab === 'social' && <Social />}
          {activeTab === 'profile' && <Profile />}
        </motion.div>
      </AnimatePresence>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Artistic Flair Global Accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-accent-soft/5 blur-[120px] rounded-full" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-streak-orange/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}

