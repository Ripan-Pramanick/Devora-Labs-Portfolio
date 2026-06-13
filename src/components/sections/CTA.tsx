"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer, scaleIn, scrollToSection } from "@/lib/utils";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-600/5 to-blue-600/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple-600/10 to-blue-600/10 rounded-full blur-3xl" />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-[15%] hidden lg:block"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="glass-card p-3">
          <Zap className="h-5 w-5 text-yellow-400" />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-[15%] hidden lg:block"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <div className="glass-card p-3">
          <Star className="h-5 w-5 text-purple-400" />
        </div>
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          {...staggerContainer()}
        >
          {/* Badge */}
          <motion.div {...fadeInUp()} className="mb-8 flex justify-center">
            <div className="glass-card inline-flex items-center gap-2 px-4 py-2">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className="text-sm text-gray-300">
                Ready to start your project?
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h2
            {...fadeInUp(0.1)}
            className="font-space-grotesk text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Let&apos;s Build Something
            <br />
            <span className="gradient-text-animated">Amazing Together</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            {...fadeInUp(0.2)}
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl"
          >
            From concept to launch, we'll be your trusted partner in creating
            exceptional web experiences that drive real results.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeInUp(0.3)}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="xl"
              variant="default"
              rightIcon={<ArrowRight className="h-5 w-5" />}
              onClick={() => scrollToSection("contact")}
            >
              Start a Project
            </Button>
            <Button
              size="xl"
              variant="secondary"
              onClick={() => scrollToSection("pricing")}
            >
              View Pricing
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            {...fadeInUp(0.4)}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8"
          >
            {[
              "Free Consultation",
              "No Obligation",
              "NDA Available",
              "Fast Response",
            ].map((indicator) => (
              <div
                key={indicator}
                className="flex items-center gap-2 text-sm text-gray-400"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
                {indicator}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}