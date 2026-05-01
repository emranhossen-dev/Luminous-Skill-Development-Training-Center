"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Zap, Target, BookOpen, Clock } from "lucide-react";

const features = [
  {
    name: "Extra Support & Care",
    description: "Dedicated 1-on-1 mentorship and extended doubt-clearing sessions to ensure you never fall behind.",
    icon: HeartHandshake,
  },
  {
    name: "Industry-Ready Curriculum",
    description: "Our courses are designed by industry experts, keeping you aligned with current market demands.",
    icon: Target,
  },
  {
    name: "Lifetime Access",
    description: "Get lifetime access to course materials, recorded lectures, and exclusive community forums.",
    icon: Clock,
  },
  {
    name: "Hands-on Projects",
    description: "Learn by building. Every course includes real-world projects that you can showcase in your portfolio.",
    icon: Zap,
  },
  {
    name: "Comprehensive Resources",
    description: "Access premium assets, source codes, templates, and reading materials completely free.",
    icon: BookOpen,
  },
  {
    name: "100% Job Assistance",
    description: "Resume building, interview preparation, and direct referrals to top tech companies.",
    icon: ShieldCheck,
  },
];

export default function Features() {
  return (
    <div className="py-24 relative" id="about">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-2">Why Choose Us</h2>
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            Built for Your Success
          </h3>
          <p className="text-lg text-gray-400">
            We don't just teach code; we build careers. Here is why thousands of students trust Luminous Skill Center for their professional growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-glass-border hover:border-primary/50 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary group-hover:text-black transition-colors duration-300" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{feature.name}</h4>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
