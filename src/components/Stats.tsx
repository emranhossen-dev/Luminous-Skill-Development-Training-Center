"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Building, Trophy } from "lucide-react";

const stats = [
  { id: 1, name: "Successful Students", value: "5,000+", icon: Trophy },
  { id: 2, name: "Total Enrolled", value: "12,000+", icon: Users },
  { id: 3, name: "Expert Mentors", value: "50+", icon: GraduationCap },
  { id: 4, name: "Modern Facilities", value: "10+", icon: Building },
];

export default function Stats() {
  return (
    <div className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-8 rounded-2xl flex flex-col items-center justify-center text-center relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-4 bg-primary/10 rounded-full mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                <dd className="text-4xl font-extrabold tracking-tight text-white mb-2">
                  {stat.value}
                </dd>
                <dt className="text-base text-gray-400 font-medium">
                  {stat.name}
                </dt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
