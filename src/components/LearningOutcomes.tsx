"use client";

import { motion } from "framer-motion";
import { Code2, Paintbrush, Database, Layout } from "lucide-react";

const outcomes = [
  {
    skill: "HTML & CSS",
    what: "The building blocks of the web.",
    why: "Learn to structure and style web pages. We teach you how to create responsive, accessible, and visually stunning layouts from scratch.",
    icon: Layout,
    color: "from-orange-400 to-red-500"
  },
  {
    skill: "JavaScript & React",
    what: "Dynamic interfaces and logic.",
    why: "Master the language of the browser. Build complex, interactive single-page applications that provide seamless user experiences.",
    icon: Code2,
    color: "from-yellow-400 to-yellow-600"
  },
  {
    skill: "Backend & Databases",
    what: "Server logic and data storage.",
    why: "Understand how to build scalable APIs with Node.js and manage data using MongoDB/SQL to power full-stack applications.",
    icon: Database,
    color: "from-green-400 to-emerald-600"
  },
  {
    skill: "UI/UX Design",
    what: "User-centered design principles.",
    why: "Discover how to design intuitive and beautiful interfaces in Figma before you write a single line of code.",
    icon: Paintbrush,
    color: "from-purple-400 to-pink-500"
  }
];

export default function LearningOutcomes() {
  return (
    <div className="py-24 bg-black/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-2">Curriculum</h2>
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            What You Will Learn
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Our comprehensive modules cover everything from the basics to advanced concepts, ensuring you are fully equipped for the industry.
          </p>
        </div>

        <div className="space-y-12">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={outcome.skill}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${isEven ? "" : "md:flex-row-reverse"}`}
              >
                <div className={`w-full md:w-1/2 flex justify-center ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                  <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full flex items-center justify-center glass border border-glass-border">
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${outcome.color} opacity-20 blur-2xl`} />
                    <Icon className="w-20 h-20 sm:w-32 sm:h-32 text-white/80 z-10" />
                  </div>
                </div>

                <div className={`w-full md:w-1/2 text-center md:text-left ${isEven ? "" : "md:text-right"}`}>
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    {outcome.skill}
                  </h4>
                  <p className="text-primary font-medium mb-4">
                    {outcome.what}
                  </p>
                  <p className="text-gray-400 leading-relaxed max-w-lg mx-auto md:mx-0">
                    {outcome.why}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
