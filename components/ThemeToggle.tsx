'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const ThemeToggle = ({ isDarkMode, toggleTheme }: ThemeToggleProps) => {
  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative w-20 h-10 rounded-full p-1.5 transition-all duration-700 ease-in-out overflow-hidden shadow-2xl",
        "backdrop-blur-xl border",
        isDarkMode 
          ? "bg-emerald-950/40 border-emerald-500/30 shadow-emerald-900/20" 
          : "bg-white/40 border-gold-400/30 shadow-gold-200/50"
      )}
      aria-label="Toggle Theme"
    >
      {/* Background Glow Effect */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-700",
        isDarkMode ? "opacity-20 bg-emerald-400" : "opacity-20 bg-gold-400"
      )} />

      {/* Sliding Pill */}
      <motion.div
        animate={{ 
          x: isDarkMode ? 40 : 0,
          backgroundColor: isDarkMode ? "#10b981" : "#f9a61a"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative z-10 w-7 h-7 rounded-full flex items-center justify-center shadow-lg"
      >
        <AnimatePresence mode="wait">
          {isDarkMode ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3 }}
            >
              <Moon size={14} className="text-emerald-950 fill-emerald-950" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3 }}
            >
              <Sun size={14} className="text-white fill-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Text Labels (Hidden but accessible or subtle) */}
      <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
        <Sun size={12} className={cn("transition-opacity duration-500", isDarkMode ? "opacity-20" : "opacity-0")} />
        <Moon size={12} className={cn("transition-opacity duration-500", isDarkMode ? "opacity-0" : "opacity-20")} />
      </div>
    </motion.button>
  );
};
