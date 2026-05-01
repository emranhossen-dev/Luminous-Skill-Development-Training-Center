"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, Globe, Code2 } from "lucide-react";

type ProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    tech: string[];
    features: string[];
    link?: string;
    github?: string;
  } | null;
};

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!project) return null;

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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-3xl glass border border-glass-border rounded-[32px] overflow-hidden"
          >
            <div className="relative h-64">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-black/50 hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{project.title}</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" className="p-2 glass rounded-full hover:text-primary transition-colors">
                    <Code2 className="w-6 h-6" />
                  </a>
                  <a href={project.link} target="_blank" className="p-2 glass rounded-full hover:text-primary transition-colors">
                    <Globe className="w-6 h-6" />
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-primary" />
                    Project Overview
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-white font-bold mb-3">Key Features</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="text-gray-400 text-sm flex items-center gap-2">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-glass-border">
                <a 
                  href={project.link || "#"} 
                  target="_blank"
                  className="w-full bg-primary text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all"
                >
                  Live Demo
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
