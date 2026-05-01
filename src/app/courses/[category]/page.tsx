"use client";

import { useState, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseModal from "@/components/CourseModal";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Users, GraduationCap } from "lucide-react";

const allCourses: Record<string, any[]> = {
  recorded: [
    {
      title: "Complete Web Design and Development with MERN",
      description: "Master full-stack development with MongoDB, Express, React, and Node.js. Build production-grade applications.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      tech: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
      outcomes: ["Build RESTful APIs", "State Management with Redux", "Cloud Deployment", "Authentication & Authorization"],
      projects: ["E-commerce App", "Social Media Dashboard", "Real-time Chat App"],
      duration: "4 Months",
      classes: "60+ Lessons"
    },
    {
      title: "Complete Digital Marketing with SEO",
      description: "Comprehensive guide to digital marketing, search engine optimization, and social media growth.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      tech: ["Google Ads", "FB Ads", "SEMrush", "Analytics"],
      outcomes: ["SEO Strategies", "PPC Campaigns", "Content Marketing", "Email Automation"],
      projects: ["Brand Growth Plan", "SEO Audit Report", "Social Media Strategy"],
      duration: "3 Months",
      classes: "45+ Lessons"
    },
    {
      title: "Accounting for Freelancing",
      description: "Manage your finances, taxes, and bookkeeping as a modern digital freelancer.",
      image: "https://images.unsplash.com/photo-1454165833762-02e5060f66d1",
      tech: ["QuickBooks", "Excel", "Tally", "Financial Planning"],
      outcomes: ["Invoice Management", "Tax Compliance", "Budgeting", "Cash Flow Analysis"],
      projects: ["Yearly Financial Plan", "Tax Filing Guide", "Freelance Budget Tracker"],
      duration: "2 Months",
      classes: "30+ Lessons"
    },
    {
      title: "Hand Stitching and Embroidery",
      description: "Traditional and modern embroidery techniques for hobbyists and professionals.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      tech: ["Design Patterns", "Needlework", "Fabric Selection"],
      outcomes: ["Basic Stitches", "Silk Ribbon Embroidery", "Pattern Design", "Marketing Your Craft"],
      projects: ["Embroidered Cushion", "Decorative Wall Art", "Custom Clothing Design"],
      duration: "3 Months",
      classes: "40+ Lessons"
    }
  ],
  govt: [
    {
      title: "Web Design and Development for Freelancing Level 3",
      description: "NTVQF Level 3 certified course focusing on industry-standard web design and freelancing success.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      tech: ["HTML5", "CSS3", "JavaScript", "WordPress"],
      outcomes: ["Responsive Design", "Freelancing Marketplace Mastery", "Project Documentation"],
      projects: ["Standard Website", "Personal Portfolio", "Client Project Simulation"],
      duration: "6 Months",
      classes: "Government Certified"
    },
    {
      title: "Accounting for Freelancing Level 4",
      description: "Advanced NTVQF Level 4 accounting certification for digital entrepreneurs.",
      image: "https://images.unsplash.com/photo-1454165833762-02e5060f66d1",
      tech: ["Advanced Excel", "Corporate Accounting", "GST/VAT"],
      outcomes: ["Audit Procedures", "Management Accounting", "Financial Reporting"],
      projects: ["Business Audit", "Complex Budgeting", "Financial Analysis Case Study"],
      duration: "6 Months",
      classes: "Government Certified"
    },
    {
      title: "Hand Stitching and Embroidery Level 2",
      description: "NTVQF Level 2 certification for traditional crafts and embroidery skills.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      tech: ["Traditional Stitches", "Machine Embroidery", "Color Theory"],
      outcomes: ["Standardization", "Quality Control", "Marketplace Integration"],
      projects: ["Certified Craft Sample", "Traditional Dress Design", "Home Decor Set"],
      duration: "4 Months",
      classes: "Government Certified"
    }
  ]
};

// Map online/offline to recorded courses for data reuse
allCourses.online = allCourses.recorded;
allCourses.offline = allCourses.recorded;

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = use(params);
  const category = resolvedParams.category;
  const courses = allCourses[category] || [];
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryTitles: Record<string, string> = {
    recorded: "Recorded Courses",
    online: "Online Batches",
    offline: "Offline Batches",
    govt: "Government Batches"
  };

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {categoryTitles[category] || "All Courses"}
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose from our specialized {category} programs and start your journey towards excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-3xl overflow-hidden border border-glass-border hover:border-primary/30 transition-all group"
            >
              <div className="h-56 relative overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              <div className="p-8 flex flex-col h-[calc(100%-14rem)]">
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{course.title}</h3>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    {course.classes}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedCourse(course);
                    setIsModalOpen(true);
                  }}
                  className="mt-auto w-full py-4 bg-white/5 border border-glass-border rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-primary hover:text-black transition-all group/btn"
                >
                  View Course Details
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <CourseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        course={selectedCourse} 
      />
      
      <Footer />
    </div>
  );
}
