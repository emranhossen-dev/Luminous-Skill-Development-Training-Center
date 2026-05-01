"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-block glass px-4 py-1.5 rounded-full text-sm font-medium text-primary mb-4 border border-primary/30">
            Welcome to the Future of Learning
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Ignite Your Potential with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">
              Luminous Skill Center
            </span>
          </h1>
          
          <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Empowering careers through cutting-edge technology and expert-led training. 
            Join us to transform your skills and shape your future.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="#courses" className="w-full sm:w-auto">
              <button className="group relative px-8 py-4 bg-primary text-black font-bold rounded-full overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all flex items-center gap-2 w-full justify-center">
                View All Courses
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            
            <Link href="/register" className="w-full sm:w-auto">
              <button className="px-8 py-4 glass text-white font-bold rounded-full hover:bg-white/10 transition-all border border-glass-border hover:border-primary/50 flex items-center gap-2 w-full justify-center">
                <UserPlus className="w-5 h-5" />
                Registration
              </button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-0" />
    </div>
  );
}
