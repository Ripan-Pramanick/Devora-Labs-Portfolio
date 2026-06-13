"use client";

import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  }

  export default function ThemeToggle({ className }: ThemeToggleProps) {
    const { isDark, toggleTheme, mounted } = useTheme();

      if (!mounted) {
          return (
                <button
                        className={cn(
                                  "relative rounded-lg p-2 text-gray-400 hover:text-white transition-colors",
                                            className
                                                    )}
                                                            aria-label="Toggle theme"
                                                                  >
                                                                          <div className="h-5 w-5" />
                                                                                </button>
                                                                                    );
                                                                                      }

                                                                                        return (
                                                                                            <motion.button
                                                                                                  onClick={toggleTheme}
                                                                                                        className={cn(
                                                                                                                "relative rounded-lg p-2 text-gray-400 hover:text-white transition-colors hover:bg-white/5",
                                                                                                                        className
                                                                                                                              )}
                                                                                                                                    whileHover={{ scale: 1.1 }}
                                                                                                                                          whileTap={{ scale: 0.9 }}
                                                                                                                                                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                                                                                                                                                    >
                                                                                                                                                          <AnimatePresence mode="wait" initial={false}>
                                                                                                                                                                  {isDark ? (
                                                                                                                                                                            <motion.div
                                                                                                                                                                                        key="moon"
                                                                                                                                                                                                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                                                                                                                                                                                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                                                                                                                                                                                                            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                                                                                                                                                                                                                        transition={{ duration: 0.2 }}
                                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                                              <Moon className="h-5 w-5" />
                                                                                                                                                                                                                                                                        </motion.div>
                                                                                                                                                                                                                                                                                ) : (
                                                                                                                                                                                                                                                                                          <motion.div
                                                                                                                                                                                                                                                                                                      key="sun"
                                                                                                                                                                                                                                                                                                                  initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                                                                                                                                                                                                                                                                                                              animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                                                                                                                                                                                                                                                                                                                          exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                                                                                                                                                                                                                                                                                                                                      transition={{ duration: 0.2 }}
                                                                                                                                                                                                                                                                                                                                                                >
                                                                                                                                                                                                                                                                                                                                                                            <Sun className="h-5 w-5" />
                                                                                                                                                                                                                                                                                                                                                                                      </motion.div>
                                                                                                                                                                                                                                                                                                                                                                                              )}
                                                                                                                                                                                                                                                                                                                                                                                                    </AnimatePresence>
                                                                                                                                                                                                                                                                                                                                                                                                        </motion.button>
                                                                                                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                                                                                                          }