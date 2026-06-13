"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Zap, Star, Sparkles } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer, scrollToSection } from "@/lib/utils";

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for small projects and MVPs",
    price: "$5,000",
    period: "starting",
    popular: false,
    features: [
      "Landing page or simple web app",
      "Responsive design",
      "Basic SEO optimization",
      "Contact form integration",
      "2 revision rounds",
      "30-day support",
      "Performance optimization",
      "Source code delivery",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Business",
    description: "For growing businesses and SaaS products",
    price: "$15,000",
    period: "starting",
    popular: true,
    features: [
      "Full web application development",
      "Custom UI/UX design",
      "Advanced SEO optimization",
      "Third-party API integration",
      "User authentication",
      "Database design & setup",
      "Admin dashboard",
      "Unlimited revisions",
      "3 months support",
      "CI/CD pipeline setup",
      "Performance monitoring",
      "Documentation",
    ],
    cta: "Start Project",
    highlight: true,
  },
  {
    name: "Custom",
    description: "For large-scale enterprise solutions",
    price: "Let's Talk",
    period: "custom pricing",
    popular: false,
    features: [
      "Complex platform development",
      "Enterprise architecture",
      "Microservices setup",
      "Advanced security features",
      "Custom integrations",
      "Load testing & optimization",
      "Dedicated project manager",
      "Priority support 24/7",
      "Team training",
      "Long-term maintenance",
      "SLA guarantee",
      "Everything in Business",
    ],
    cta: "Contact Us",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Pricing"
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your project. No hidden fees, no surprises."
        />

        <motion.div
          className="grid grid-cols-1 gap-8 lg:grid-cols-3"
          {...staggerContainer()}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              {...fadeInUp(index * 0.15)}
              className="flex"
            >
              <Card
                variant={plan.highlight ? "gradient" : "glass"}
                padding="none"
                className={`relative flex flex-col w-full ${
                  plan.highlight
                    ? "border-purple-500/30 shadow-lg shadow-purple-500/10"
                    : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge variant="purple" glow size="lg">
                      <Star className="mr-1 h-3 w-3 fill-current" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="p-8 pb-0">
                  {/* Plan Name */}
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-space-grotesk text-2xl font-bold text-white">
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <Sparkles className="h-5 w-5 text-purple-400" />
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="font-space-grotesk text-5xl font-bold text-white">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-gray-500 text-sm">
                          {plan.period}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant={plan.highlight ? "default" : "secondary"}
                    size="lg"
                    className="w-full"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    onClick={() => scrollToSection("contact")}
                  >
                    {plan.cta}
                  </Button>
                </CardHeader>

                <CardContent className="p-8 pt-6 flex-1">
                  {/* Features List */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-400 mb-4">
                      What's included:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + featureIndex * 0.03 }}
                          viewport={{ once: true }}
                        >
                          <div className="mt-0.5 flex-shrink-0">
                            <Check className="h-4 w-4 text-purple-400" />
                          </div>
                          <span className="text-sm text-gray-300">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Custom Quote */}
        <motion.div
          className="mt-16 text-center"
          {...fadeInUp(0.4)}
        >
          <Card variant="glass" padding="lg" className="inline-block">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
              <div className="flex items-center gap-3">
                <Zap className="h-6 w-6 text-purple-400" />
                <span className="text-gray-300">
                  Need a custom solution? Let's discuss your project.
                </span>
              </div>
              <Button
                variant="default"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => scrollToSection("contact")}
              >
                Get Custom Quote
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}