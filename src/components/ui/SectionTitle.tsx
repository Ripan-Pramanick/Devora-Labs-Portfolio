"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/utils";
import Badge from "./Badge";

interface SectionTitleProps {
  badge?: string;
    title: string;
      description?: string;
        align?: "left" | "center";
          className?: string;
            lightText?: boolean;
            }

            export default function SectionTitle({
              badge,
                title,
                  description,
                    align = "center",
                      className,
                        lightText = false,
                        }: SectionTitleProps) {
                          return (
                              <motion.div
                                    className={cn(
                                            "mb-16",
                                                    align === "center" && "text-center",
                                                            align === "left" && "text-left",
                                                                    className
                                                                          )}
                                                                                {...fadeInUp()}
                                                                                    >
                                                                                          {badge && (
                                                                                                  <div className={cn("mb-4", align === "center" && "flex justify-center")}>
                                                                                                            <Badge>{badge}</Badge>
                                                                                                                    </div>
                                                                                                                          )}
                                                                                                                                <h2
                                                                                                                                        className={cn(
                                                                                                                                                  "font-space-grotesk text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl",
                                                                                                                                                            lightText ? "text-white" : "text-white"
                                                                                                                                                                    )}
                                                                                                                                                                          >
                                                                                                                                                                                  {title}
                                                                                                                                                                                        </h2>
                                                                                                                                                                                              {description && (
                                                                                                                                                                                                      <p
                                                                                                                                                                                                                className={cn(
                                                                                                                                                                                                                            "mt-6 max-w-2xl text-lg text-gray-400",
                                                                                                                                                                                                                                        align === "center" && "mx-auto"
                                                                                                                                                                                                                                                  )}
                                                                                                                                                                                                                                                          >
                                                                                                                                                                                                                                                                    {description}
                                                                                                                                                                                                                                                                            </p>
                                                                                                                                                                                                                                                                                  )}
                                                                                                                                                                                                                                                                                      </motion.div>
                                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                                        }