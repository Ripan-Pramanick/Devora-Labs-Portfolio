"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  Clock,
  MessageSquare,
  User,
  Briefcase,
  DollarSign,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/utils";
import { BUDGET_OPTIONS } from "@/lib/constants";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  projectDetails: z
    .string()
    .min(10, "Please provide at least 10 characters")
    .max(1000, "Project details must be less than 1000 characters"),
  budget: z.string().min(1, "Please select a budget range"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@devoralabs.com",
    href: "mailto:hello@devoralabs.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
    href: "#",
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Form data:", data);
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Contact"
          title="Let's Build Something Great"
          description="Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you within 24 hours."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            {...fadeInLeft()}
          >
            <Card variant="glass" padding="lg">
              <h3 className="font-space-grotesk text-xl font-semibold text-white mb-6">
                Get in Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    className="flex items-start gap-4 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:bg-purple-500/20 group-hover:border-purple-500/30 transition-all duration-300">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-0.5">
                        {info.label}
                      </p>
                      <p className="text-white font-medium group-hover:text-purple-400 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </Card>

            {/* Availability Card */}
            <Card variant="glass" padding="lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm text-green-400 font-medium">
                  Available for new projects
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                We're currently accepting new projects. Typical response time is
                within 24 hours during business days.
              </p>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            {...fadeInRight()}
          >
            <Card variant="glass" padding="lg">
              {isSubmitted ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-12 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 mb-6">
                    <Send className="h-10 w-10 text-green-400" />
                  </div>
                  <h3 className="font-space-grotesk text-2xl font-bold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-400 max-w-md">
                    Thank you for reaching out. We'll review your project and
                    get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Name Field */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          id="name"
                          type="text"
                          {...register("name")}
                          className={`w-full rounded-lg bg-white/[0.03] border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 ${
                            errors.name
                              ? "border-red-500/50"
                              : "border-white/[0.05]"
                          }`}
                          placeholder="John Doe"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-sm text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          id="email"
                          type="email"
                          {...register("email")}
                          className={`w-full rounded-lg bg-white/[0.03] border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 ${
                            errors.email
                              ? "border-red-500/50"
                              : "border-white/[0.05]"
                          }`}
                          placeholder="john@example.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-sm text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Budget Field */}
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Budget Range
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <select
                        id="budget"
                        {...register("budget")}
                        className={`w-full rounded-lg bg-white/[0.03] border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 appearance-none cursor-pointer ${
                          errors.budget
                            ? "border-red-500/50"
                            : "border-white/[0.05]"
                        }`}
                        defaultValue=""
                      >
                        <option value="" disabled className="bg-[#0F172A]">
                          Select your budget
                        </option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option
                            key={option.value}
                            value={option.value}
                            className="bg-[#0F172A]"
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.budget && (
                      <p className="mt-1.5 text-sm text-red-400">
                        {errors.budget.message}
                      </p>
                    )}
                  </div>

                  {/* Project Details Field */}
                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Project Details
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-4 h-4 w-4 text-gray-500" />
                      <textarea
                        id="projectDetails"
                        {...register("projectDetails")}
                        rows={5}
                        className={`w-full rounded-lg bg-white/[0.03] border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 resize-none ${
                          errors.projectDetails
                            ? "border-red-500/50"
                            : "border-white/[0.05]"
                        }`}
                        placeholder="Tell us about your project, goals, and timeline..."
                      />
                    </div>
                    {errors.projectDetails && (
                      <p className="mt-1.5 text-sm text-red-400">
                        {errors.projectDetails.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    isLoading={isSubmitting}
                    rightIcon={<Send className="h-4 w-4" />}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}