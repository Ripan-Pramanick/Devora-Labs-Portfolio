export const SITE_CONFIG = {
      name: "Devora Labs",
        tagline: "Building Modern Web Applications",
          description:
              "We help startups and businesses build fast, scalable and beautiful web applications.",
                url: "https://devoralabs.com",
                  ogImage: "/og-image.png",
                    email: "hello@devoralabs.com",
                      phone: "+1 (555) 123-4567",
                        address: "San Francisco, CA",
                          social: {
                              twitter: "https://twitter.com/devoralabs",
                                  github: "https://github.com/devoralabs",
                                      linkedin: "https://linkedin.com/company/devoralabs",
                                          dribbble: "https://dribbble.com/devoralabs",
                                            },
                                            };

                                            export const NAV_LINKS = [
                                              { label: "Home", href: "/" },
                                                { label: "Services", href: "#services" },
                                                  { label: "Projects", href: "#projects" },
                                                    { label: "Pricing", href: "#pricing" },
                                                      { label: "Contact", href: "#contact" },
                                                      ] as const;

                                                      export const ANIMATION_CONFIG = {
                                                        duration: 0.6,
                                                          ease: [0.4, 0, 0.2, 1],
                                                            stagger: 0.1,
                                                              viewport: { once: true, margin: "-100px" },
                                                              };

                                                              export const BUDGET_OPTIONS = [
                                                                { value: "under-5k", label: "Under $5,000" },
                                                                  { value: "5k-10k", label: "$5,000 - $10,000" },
                                                                    { value: "10k-25k", label: "$10,000 - $25,000" },
                                                                      { value: "25k-50k", label: "$25,000 - $50,000" },
                                                                        { value: "50k-plus", label: "$50,000+" },
                                                                          { value: "not-sure", label: "Not sure yet" },
                                                                          ] as const;

                                                                          export const TECH_STACK_ITEMS = [
                                                                            { name: "Next.js", icon: "⚡", category: "frontend" as const, experience: 95 },
                                                                              { name: "React", icon: "⚛️", category: "frontend" as const, experience: 98 },
                                                                                { name: "TypeScript", icon: "📘", category: "frontend" as const, experience: 96 },
                                                                                  { name: "Tailwind CSS", icon: "🎨", category: "frontend" as const, experience: 95 },
                                                                                    { name: "Node.js", icon: "🟢", category: "backend" as const, experience: 92 },
                                                                                      { name: "Express", icon: "🚂", category: "backend" as const, experience: 90 },
                                                                                        { name: "MongoDB", icon: "🍃", category: "database" as const, experience: 88 },
                                                                                          { name: "PostgreSQL", icon: "🐘", category: "database" as const, experience: 91 },
                                                                                            { name: "Redis", icon: "🔴", category: "database" as const, experience: 85 },
                                                                                              { name: "Docker", icon: "🐳", category: "devops" as const, experience: 88 },
                                                                                                { name: "AWS", icon: "☁️", category: "devops" as const, experience: 87 },
                                                                                                  { name: "Figma", icon: "🎯", category: "design" as const, experience: 93 },
                                                                                                  ] as const;

                                                                                                  export const METADATA = {
                                                                                                    title: {
                                                                                                        default: "Devora Labs - Modern Web Development Agency",
                                                                                                            template: "%s | Devora Labs",
                                                                                                              },
                                                                                                                description: SITE_CONFIG.description,
                                                                                                                  keywords: [
                                                                                                                      "web development",
                                                                                                                          "Next.js",
                                                                                                                              "React",
                                                                                                                                  "TypeScript",
                                                                                                                                      "SaaS development",
                                                                                                                                          "web agency",
                                                                                                                                            ],
                                                                                                                                            };
}