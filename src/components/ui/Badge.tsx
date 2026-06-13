"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "purple" | "blue" | "green" | "outline";
    size?: "sm" | "default" | "lg";
      glow?: boolean;
      }

      export default function Badge({
        children,
          className,
            variant = "default",
              size = "default",
                glow = false,
                  ...props
                  }: BadgeProps) {
                    const variants = {
                        default: "bg-purple-500/10 text-purple-400 border-purple-500/20",
                            purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
                                blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
                                    green: "bg-green-500/10 text-green-400 border-green-500/20",
                                        outline: "bg-transparent text-gray-400 border-gray-700",
                                          };

                                            const sizes = {
                                                sm: "px-2.5 py-0.5 text-xs",
                                                    default: "px-3 py-1 text-sm",
                                                        lg: "px-4 py-1.5 text-base",
                                                          };

                                                            return (
                                                                <motion.div
                                                                      className={cn(
                                                                              "inline-flex items-center rounded-full border font-medium backdrop-blur-sm",
                                                                                      variants[variant],
                                                                                              sizes[size],
                                                                                                      glow && "shadow-lg shadow-purple-500/20",
                                                                                                              className
                                                                                                                    )}
                                                                                                                          whileHover={{ scale: 1.05 }}
                                                                                                                                whileTap={{ scale: 0.95 }}
                                                                                                                                      {...props}
                                                                                                                                          >
                                                                                                                                                {glow && (
                                                                                                                                                        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
                                                                                                                                                              )}
                                                                                                                                                                    {children}
                                                                                                                                                                        </motion.div>
                                                                                                                                                                          );
                                                                                                                                                                          }