"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Rocket, Brain, BookOpen } from "lucide-react";

type CourseModalProps = {
  isOpen: boolean;
  onClose: () => void;
  course: {
    title: string;
    description: string;
    image: string;
    outcomes: string[];
    projects: string[];
    tech: string[];
  } | null;
};

export default function CourseModal({ isOpen, onClose, course }: CourseModalProps) {
  if (!course) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass border border-glass-border rounded-[32px] shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="flex flex-col lg:flex-row">
              {/* Left Side - Image & Tech */}
              <div className="lg:w-1/3 p-8 bg-black/20">
                <div className="rounded-2xl overflow-hidden mb-6 border border-glass-border">
                  <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                </div>
                <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-primary" />
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {course.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Side - Details */}
              <div className="lg:w-2/3 p-8">
                <h2 className="text-3xl font-bold text-white mb-4">{course.title}</h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {course.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* What You Learn */}
                  <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Brain className="w-5 h-5 text-primary" />
                      What You'll Learn
                    </h4>
                    <ul className="space-y-3">
                      {course.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What You Build */}
                  <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      Projects You'll Build
                    </h4>
                    <ul className="space-y-3">
                      {course.projects.map((project) => (
                        <li key={project} className="flex items-start gap-2 text-sm text-gray-300">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0 mt-2" />
                          {project}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10">
                  <button className="w-full bg-primary text-black font-bold py-4 rounded-2xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
