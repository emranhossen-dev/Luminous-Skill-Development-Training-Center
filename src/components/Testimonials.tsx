"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Frontend Developer at TechCorp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    content: "Luminous Skill Center completely transformed my career. The mentors are incredibly supportive, and the curriculum is perfectly aligned with industry needs. I landed my dream job within 2 months of graduation.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Full Stack Engineer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    content: "The hands-on projects were the game changer for me. Building real applications instead of just following tutorials gave me the confidence to pass technical interviews with ease.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "UI/UX Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    content: "I started with zero design background. The structured learning path and the constant feedback from instructors helped me build a portfolio that stands out. Highly recommended!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <div className="py-24 bg-black/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-2">Student Feedback</h2>
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            Hear From Our Alumni
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Join thousands of successful graduates who have transformed their careers through our intensive training programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="glass p-8 rounded-2xl relative border border-glass-border hover:border-primary/50 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              <div className="flex items-center gap-2 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-300 italic mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-glass-border pt-6 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-primary/50 object-cover"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-primary text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
