"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { fadeInUp } from "@/lib/utils";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex(
      (prev) =>
        (prev + newDirection + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[currentIndex] ?? testimonials[0];
  const safeTestimonial = currentTestimonial ?? testimonials[0] ?? {
    id: "fallback",
    name: "Client",
    role: "Partner",
    company: "Devora Labs",
    avatar: "",
    content: "Trusted by teams who value quality and speed.",
    rating: 5,
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 dot-pattern opacity-10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Testimonials"
          title="What Our Clients Say"
          description="Don't just take our word for it - hear from some of our amazing clients."
        />

        <div className="mx-auto max-w-4xl">
          {/* Featured Testimonial Slider */}
          <motion.div {...fadeInUp()} className="relative mb-16">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <Card variant="glass" padding="lg" className="relative">
                    {/* Quote Icon */}
                    <div className="absolute top-6 right-6">
                      <Quote className="h-12 w-12 text-purple-400/10" />
                    </div>

                    <div className="relative">
                      {/* Stars */}
                      <div className="flex items-center gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 + 0.3 }}
                          >
                            <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Testimonial Content */}
                      <blockquote className="mb-8">
                        <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed font-medium">
                          &ldquo;{safeTestimonial.content}&rdquo;
                        </p>
                      </blockquote>

                      {/* Author Info */}
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="h-14 w-14 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold ring-2 ring-purple-500/20">
                          {safeTestimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-space-grotesk font-semibold text-white">
                            {safeTestimonial.name}
                          </div>
                          <div className="text-sm text-gray-400">
                            {safeTestimonial.role} at{" "}
                            <span className="text-purple-400">
                              {safeTestimonial.company}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4">
              <motion.button
                onClick={() => paginate(-1)}
                className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.05] border border-white/[0.05] text-gray-400 hover:text-white hover:bg-white/[0.1] hover:border-purple-500/30 transition-all duration-300 backdrop-blur-sm"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                onClick={() => paginate(1)}
                className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.05] border border-white/[0.05] text-gray-400 hover:text-white hover:bg-white/[0.1] hover:border-purple-500/30 transition-all duration-300 backdrop-blur-sm"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Testimonial Grid */}
          <motion.div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Card
                  variant="glass"
                  padding="lg"
                  hover
                  className="h-full cursor-pointer"
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/[0.05]">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 flex items-center justify-center text-white text-xs font-bold">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}