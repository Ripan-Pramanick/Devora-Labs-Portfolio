"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Eye,
  Code2,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/utils";
import { projects } from "@/data/projects";
import Image from "next/image";

const categories = [
  { label: "All", value: "all" },
  { label: "SaaS", value: "saas" },
  { label: "Platforms", value: "platform" },
  { label: "Landing Pages", value: "landing" },
  { label: "Applications", value: "application" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Our Work"
          title="Featured Projects"
          description="Showcasing our best work - from SaaS platforms to high-converting landing pages."
        />

        {/* Featured Projects */}
        <div className="mb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                {...fadeInUp(index * 0.2)}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <Card
                  variant="glass"
                  padding="none"
                  className="overflow-hidden group cursor-pointer h-full"
                >
                  {/* Project Image */}
                  <div className="relative h-64 sm:h-80 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center">
                      <Code2 className="h-16 w-16 text-purple-400/30" />
                    </div>
                    
                    {/* Hover Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent flex items-center justify-center gap-4"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="flex gap-3"
                      >
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              size="sm"
                              variant="default"
                              leftIcon={<Eye className="h-4 w-4" />}
                            >
                              Live Demo
                            </Button>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              size="sm"
                              variant="secondary"
                              leftIcon={<Github className="h-4 w-4" />}
                            >
                              Source
                            </Button>
                          </a>
                        )}
                      </motion.div>
                    </motion.div>
                  </div>

                  <CardContent className="p-6">
                    {/* Category Badge */}
                    <div className="mb-3">
                      <Badge variant="purple" size="sm">
                        {project.category}
                      </Badge>
                    </div>

                    {/* Title */}
                    <h3 className="font-space-grotesk text-2xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md bg-white/[0.03] border border-white/[0.05] px-2.5 py-1 text-xs text-gray-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="inline-flex items-center rounded-md bg-white/[0.03] border border-white/[0.05] px-2.5 py-1 text-xs text-purple-400">
                          +{project.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4 pt-4 border-t border-white/[0.05]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Preview
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
                        >
                          <Github className="h-4 w-4" />
                          View Code
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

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
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-purple-500/10 border border-purple-500/20 rounded-lg"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* All Projects Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          {...staggerContainer()}
          key={activeCategory}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card
                  variant="glass"
                  hover
                  padding="none"
                  className="overflow-hidden h-full"
                >
                  {/* Image Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-purple-600/10 to-blue-600/10 flex items-center justify-center">
                    <Code2 className="h-12 w-12 text-purple-400/20" />
                  </div>

                  <div className="p-5">
                    <h3 className="font-space-grotesk text-lg font-semibold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs text-gray-500 bg-white/[0.02] px-2 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="mt-12 text-center"
          {...fadeInUp(0.4)}
        >
          <Button
            variant="outline"
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}