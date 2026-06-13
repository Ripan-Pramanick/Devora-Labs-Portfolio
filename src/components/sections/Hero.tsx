"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { scrollToSection } from "@/lib/utils";
import HeroBackground from "@/components/ui/HeroBackground";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const floatingElements = [
    { icon: Zap, className: "top-20 left-[10%]", delay: 0 },
    { icon: Shield, className: "top-40 right-[15%]", delay: 0.5 },
    { icon: Sparkles, className: "bottom-40 left-[20%]", delay: 1 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Premium Animated Multi-Layer Background */}
      <HeroBackground />

      {/* Floating UI Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute ${element.className} hidden lg:block z-10`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: element.delay + 0.8, duration: 0.6 }}
        >
          <motion.div
            className="glass-card p-3 backdrop-blur-xl"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: element.delay,
            }}
          >
            <element.icon className="h-5 w-5 text-purple-400" />
          </motion.div>
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <Badge variant="purple" glow size="lg">
              <Sparkles className="mr-2 h-4 w-4" />
              Premium Web Development Agency
            </Badge>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-space-grotesk text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Building Modern
            <br />
            <span className="gradient-text-animated">Web Applications</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-8 max-w-2xl text-lg text-gray-400 sm:text-xl lg:text-2xl leading-relaxed"
          >
            We help startups and businesses build fast, scalable, and beautiful
            web applications that drive growth and deliver exceptional user
            experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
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
              rightIcon={<Play className="h-5 w-5" />}
              onClick={() => scrollToSection("projects")}
            >
              View Our Work
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-col items-center gap-6"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-[#0F172A] bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="text-sm text-gray-400">
                <span className="text-white font-semibold">50+</span> happy
                clients
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 sm:gap-12">
              {[
                { value: "98%", label: "Client Satisfaction" },
                { value: "50+", label: "Projects Delivered" },
                { value: "3x", label: "Faster Time to Market" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-white font-space-grotesk">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => scrollToSection("services")}
        >
          <span className="text-xs text-gray-500 uppercase tracking-wider">
            Scroll
          </span>
          <div className="h-10 w-6 rounded-full border-2 border-gray-600 flex justify-center p-1">
            <motion.div
              className="h-1.5 w-1.5 rounded-full bg-purple-400"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}