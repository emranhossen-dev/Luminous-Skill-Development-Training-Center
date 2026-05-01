"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Video, MonitorPlay, Users, Landmark, Star, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import CourseModal from "./CourseModal";

const categories = [
  {
    id: "recorded",
    title: "Recorded Courses",
    description: "Learn at your own pace with HD video lessons available 24/7. Perfect for busy professionals and students.",
    icon: Video,
    rating: 4.8,
    duration: "Lifetime Access",
    level: "Beginner to Advanced",
    students: "2,500+",
    color: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-500/20",
    buttonText: "View Details",
    href: "/courses/recorded",
    modalData: {
      title: "Recorded Courses Overview",
      description: "Our recorded courses offer maximum flexibility. You get high-quality video lessons, source codes, and lifetime access to all future updates.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      tech: ["Self-Paced", "Video HD", "Source Code", "Lifetime Support"],
      outcomes: ["Flexible Learning Schedule", "Complete Course Materials", "Direct Mentor Q&A", "Verified Certificates"],
      projects: ["MERN Web Dev", "Digital Marketing", "Accounting", "Hand Stitching"]
    }
  },
  {
    id: "online",
    title: "Online Batch",
    description: "Interactive live sessions with real-time mentor support. Join our global community of learners.",
    icon: MonitorPlay,
    rating: 4.9,
    duration: "3-6 Months",
    level: "All Levels",
    students: "1,800+",
    color: "from-cyan-500 to-blue-500",
    shadow: "shadow-cyan-500/20",
    buttonText: "View Details",
    href: "/courses/online",
    modalData: {
      title: "Online Live Batch Overview",
      description: "Experience the classroom from home. Real-time interaction, live coding, and instant doubt clearing with expert mentors.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998",
      tech: ["Live Zoom", "Interactive", "Real-time", "Group Study"],
      outcomes: ["Direct Expert Feedback", "Collaborative Environment", "Soft Skills Training", "Industry Networking"],
      projects: ["Live MERN Project", "Social Media Campaign", "Business Accounting", "Pattern Design"]
    }
  },
  {
    id: "offline",
    title: "Offline Batch",
    description: "In-person training with hands-on practical experience in our modern lab facilities.",
    icon: Users,
    rating: 4.7,
    duration: "2-4 Months",
    level: "Intermediate",
    students: "1,200+",
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
    buttonText: "View Details",
    href: "/courses/offline",
    modalData: {
      title: "Offline Batch Overview",
      description: "Join us at our state-of-the-art campus. Hands-on training, physical lab access, and face-to-face mentorship.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655",
      tech: ["Campus Lab", "Physical Class", "Equipment Access", "Face-to-Face"],
      outcomes: ["Hands-on Lab Practice", "Intensive Workshops", "Physical Networking", "Career Placement Support"],
      projects: ["Full Stack Lab Project", "Market Analysis", "Audit Case Study", "Advanced Embroidery"]
    }
  },
  {
    id: "govt",
    title: "Government Batch",
    description: "Official certified programs with job placement support. Specialized training for government projects.",
    icon: Landmark,
    rating: 4.9,
    duration: "6-12 Months",
    level: "Professional",
    students: "800+",
    color: "from-orange-500 to-amber-500",
    shadow: "shadow-orange-500/20",
    buttonText: "Apply for Govt Course",
    href: "/courses/govt",
    modalData: {
      title: "Government Batch Certification",
      description: "NTVQF level certified programs designed for national and international recognition. Fully government-funded or subsidized.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      tech: ["NTVQF Certified", "Govt Project", "Industry 4.0", "Skills Dev"],
      outcomes: ["Govt Recognized Certificate", "Guaranteed Internships", "National Skills Portal Access", "Financial Grant Support"],
      projects: ["Web Dev Level 3", "Accounting Level 4", "Embroidery Level 2"]
    }
  }
];

export default function CourseCategories() {
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="py-24 relative overflow-hidden" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-2">Our Batches</h2>
          <h3 className="text-4xl font-extrabold text-white sm:text-5xl">
            Choose Your Learning Path
          </h3>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
            Flexible training options designed to fit your schedule and career goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1A1033] rounded-[32px] p-8 border border-white/5 flex flex-col items-center text-center group hover:border-primary/20 transition-all duration-500"
              >
                {/* Icon Container */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${category.color} p-[1px] mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <div className="w-full h-full bg-[#1A1033] rounded-2xl flex items-center justify-center">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>

                <h4 className="text-2xl font-bold text-white mb-4">{category.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4">
                  {category.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-8">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="ml-2 text-white font-bold">{category.rating}</span>
                </div>

                {/* Details List */}
                <div className="w-full space-y-3 mb-10 text-sm">
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Duration</span>
                    <span className="text-white font-medium">{category.duration}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Level</span>
                    <span className="text-white font-medium">{category.level}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Students</span>
                    <span className="text-white font-medium">{category.students}</span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="w-full mt-auto space-y-4">
                  <button 
                    onClick={() => {
                      setSelectedCategory(category.modalData);
                      setIsModalOpen(true);
                    }}
                    className="w-full"
                  >
                    <div className={`w-full bg-gradient-to-r ${category.color} p-[1px] rounded-2xl ${category.shadow} group-hover:shadow-lg transition-all duration-300`}>
                      <div className="w-full h-14 bg-[#1A1033]/10 rounded-2xl flex items-center justify-between px-6 group-hover:bg-transparent transition-colors">
                        <span className="text-white font-bold">{category.buttonText}</span>
                        <ChevronRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </button>
                  
                  <Link 
                    href={category.href}
                    className="text-gray-500 text-xs hover:text-primary transition-colors flex items-center justify-center gap-1 group/link"
                  >
                    See all courses in this category
                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      <CourseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        course={selectedCategory} 
      />
    </section>
  );
}
