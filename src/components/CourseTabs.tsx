"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Video, MonitorPlay, Users, FolderKanban, ArrowRight } from "lucide-react";

type Course = {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
};

const categories = [
  { id: "recorded", label: "Recorded Course", icon: Video },
  { id: "online", label: "Online Live Course", icon: MonitorPlay },
  { id: "offline", label: "Offline Course", icon: Users },
  { id: "asset", label: "Asset Project Free", icon: FolderKanban },
];

const coursesData: Record<string, Course[]> = {
  recorded: [
    {
      id: "r1",
      title: "Full-Stack Web Development Mastery",
      description: "Master React, Node.js, and databases at your own pace with comprehensive pre-recorded modules.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      duration: "40 Hours",
      level: "Beginner to Advanced",
    },
    {
      id: "r2",
      title: "UI/UX Design Essentials",
      description: "Learn Figma, design thinking, and create stunning user interfaces.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
      duration: "25 Hours",
      level: "Beginner",
    },
  ],
  online: [
    {
      id: "o1",
      title: "Live MERN Stack Bootcamp",
      description: "Interactive live sessions to build production-ready full-stack applications with industry experts.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      duration: "3 Months",
      level: "Intermediate",
    },
    {
      id: "o2",
      title: "Advanced Data Science",
      description: "Live python coding, machine learning models, and real-world data analysis.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      duration: "4 Months",
      level: "Advanced",
    },
  ],
  offline: [
    {
      id: "f1",
      title: "Physical Tech Innovators Program",
      description: "Hands-on learning in our state-of-the-art labs. Learn hardware and software integration.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
      duration: "6 Months",
      level: "All Levels",
    },
  ],
  asset: [
    {
      id: "a1",
      title: "Free E-Commerce Project Walkthrough",
      description: "Complete source code and video walkthrough of a modern e-commerce platform.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      duration: "5 Hours",
      level: "Beginner",
    },
  ],
};

export default function CourseTabs() {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  return (
    <div className="py-24" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-2">Our Programs</h2>
          <h3 className="text-4xl font-extrabold text-white sm:text-5xl">
            Explore Our Learning Paths
          </h3>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the format that fits your learning style. We offer flexible options to ensure your success.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`relative px-6 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.3)] scale-105"
                    : "glass text-gray-300 hover:text-white hover:bg-white/5 border border-glass-border"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-black" : "text-primary"}`} />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Course Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {coursesData[activeTab]?.map((course) => (
                <div key={course.id} className="glass rounded-2xl overflow-hidden border border-glass-border group hover:border-primary/50 transition-colors">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3 text-sm text-primary">
                      <span>{course.duration}</span>
                      <span>•</span>
                      <span>{course.level}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{course.title}</h4>
                    <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                      {course.description}
                    </p>
                    <button className="text-primary font-medium flex items-center gap-2 group/btn hover:text-white transition-colors">
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
