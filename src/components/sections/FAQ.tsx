"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, MessageCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer, scrollToSection } from "@/lib/utils";
import { faqItems } from "@/data/faq";

const categories = [
  { label: "All", value: "all" },
  { label: "Process", value: "process" },
  { label: "Pricing", value: "pricing" },
  { label: "Technical", value: "technical" },
  { label: "General", value: "general" },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFAQs =
    activeCategory === "all"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about working with Devora Labs."
        />

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          {...fadeInUp(0.2)}
        >
          {categories.map((category) => (
            <motion.button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeCategory === category.value
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeCategory === category.value && (
                <motion.div
                  layoutId="activeFAQCategory"
                  className="absolute inset-0 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          className="space-y-4"
          {...staggerContainer()}
          key={activeCategory}
        >
          <AnimatePresence mode="wait">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openItems.includes(faq.id);
              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card
                    variant="glass"
                    padding="none"
                    className={`cursor-pointer transition-all duration-300 ${
                      isOpen
                        ? "border-purple-500/30 shadow-lg shadow-purple-500/5"
                        : "hover:border-white/[0.08]"
                    }`}
                    onClick={() => toggleItem(faq.id)}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          {/* Question Icon */}
                          <div
                            className={`flex-shrink-0 mt-0.5 ${
                              isOpen ? "text-purple-400" : "text-gray-600"
                            } transition-colors duration-300`}
                          >
                            <HelpCircle className="h-5 w-5" />
                          </div>
                          <div>
                            <h3
                              className={`text-base sm:text-lg font-medium transition-colors duration-300 ${
                                isOpen ? "text-white" : "text-gray-300"
                              }`}
                            >
                              {faq.question}
                            </h3>
                          </div>
                        </div>
                        {/* Toggle Icon */}
                        <motion.div
                          className={`flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-300 ${
                            isOpen
                              ? "border-purple-500/30 bg-purple-500/10 text-purple-400"
                              : "border-white/[0.05] bg-white/[0.02] text-gray-600"
                          }`}
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </motion.div>
                      </div>

                      {/* Answer */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 pl-9">
                              <div className="h-px w-full bg-gradient-to-r from-purple-500/20 via-purple-500/10 to-transparent mb-4" />
                              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Still Have Questions */}
        <motion.div
          className="mt-16 text-center"
          {...fadeInUp(0.4)}
        >
          <Card variant="glass" padding="lg" className="inline-block">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-6 w-6 text-purple-400" />
                <div className="text-left">
                  <p className="text-white font-medium">Still have questions?</p>
                  <p className="text-sm text-gray-400">
                    We're here to help. Let's talk.
                  </p>
                </div>
              </div>
              <Button
                variant="default"
                onClick={() => scrollToSection("contact")}
              >
                Contact Us
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}