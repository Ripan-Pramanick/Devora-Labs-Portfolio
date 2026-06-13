export interface Project {
      id: string;
        title: string;
          description: string;
            longDescription: string;
              image: string;
                tags: string[];
                  techStack: string[];
                    githubUrl?: string;
                      liveUrl?: string;
                        featured: boolean;
                          category: "saas" | "landing" | "platform" | "application";
                          }

                          export interface Service {
                            id: string;
                              title: string;
                                description: string;
                                  icon: string;
                                    features: string[];
                                    }

                                    export interface Testimonial {
                                      id: string;
                                        name: string;
                                          role: string;
                                            company: string;
                                              avatar: string;
                                                content: string;
                                                  rating: number;
                                                  }

                                                  export interface FAQItem {
                                                    id: string;
                                                      question: string;
                                                        answer: string;
                                                          category: "general" | "process" | "pricing" | "technical";
                                                          }

                                                          export interface PricingPlan {
                                                            id: string;
                                                              name: string;
                                                                description: string;
                                                                  price: string;
                                                                    currency: string;
                                                                      period: string;
                                                                        features: string[];
                                                                          highlighted: boolean;
                                                                            cta: string;
                                                                              popular?: boolean;
                                                                              }

                                                                              export interface ProcessStep {
                                                                                id: string;
                                                                                  step: number;
                                                                                    title: string;
                                                                                      description: string;
                                                                                        icon: string;
                                                                                          duration: string;
                                                                                          }

                                                                                          export interface NavLink {
                                                                                            label: string;
                                                                                              href: string;
                                                                                                external?: boolean;
                                                                                                }

                                                                                                export interface ContactFormData {
                                                                                                  name: string;
                                                                                                    email: string;
                                                                                                      projectDetails: string;
                                                                                                        budget: string;
                                                                                                        }

                                                                                                        export interface TechStackItem {
                                                                                                          name: string;
                                                                                                            icon: string;
                                                                                                              category: "frontend" | "backend" | "database" | "devops" | "design";
                                                                                                                experience: number; // percentage
                                                                                                                }

                                                                                                                export interface SectionProps {
                                                                                                                  className?: string;
                                                                                                                    id?: string;
                                                                                                                    }

                                                                                                                    export interface AnimationVariants {
                                                                                                                      hidden: Record<string, unknown>;
                                                                                                                        visible: Record<string, unknown>;
                                                                                                                        }
}