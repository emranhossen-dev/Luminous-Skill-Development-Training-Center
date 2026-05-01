"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Layers, ArrowRight } from "lucide-react";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    id: 1,
    title: "Eco-Commerce Hub",
    description: "A sustainable e-commerce platform with real-time inventory and carbon footprint tracking.",
    fullDescription: "Eco-Commerce Hub is a pioneering platform designed for environmentally conscious consumers. It features a robust product management system, seamless Stripe integration for payments, and an innovative algorithm that calculates the carbon footprint of each delivery. Built with Next.js and MongoDB, it handles high traffic with ease.",
    tech: ["Next.js", "MongoDB", "Stripe", "Tailwind"],
    features: ["Real-time Inventory", "Carbon Footprint Tracking", "AI Product Recommendations", "Responsive Admin Panel"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "HealthSync AI",
    description: "AI-powered healthcare management system for diagnostic clinics and patient history tracking.",
    fullDescription: "HealthSync AI revolutionizes clinic management by using machine learning to predict patient trends and assist in preliminary diagnostics. It ensures data security through end-to-end encryption and provides an intuitive interface for both medical staff and patients.",
    tech: ["React", "Python", "FastAPI", "PostgreSQL"],
    features: ["Diagnostic Assistant", "Secure Data Vault", "Automated Appointments", "Telehealth Integration"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "FinTrack Pro",
    description: "Advanced financial tracking and budgeting app with bank-grade security and analytics.",
    fullDescription: "FinTrack Pro helps users take control of their finances with detailed spending analytics, budget forecasting, and direct bank synchronization. It uses advanced data visualization to make complex financial data easy to understand.",
    tech: ["TypeScript", "Node.js", "D3.js", "AWS"],
    features: ["Automatic Categorization", "Budget Forecasting", "Investment Portfolio Tracker", "Multi-currency Support"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "SocialSphere",
    description: "Next-gen social networking platform with decentralised identity and content moderation.",
    fullDescription: "SocialSphere focuses on privacy and community engagement. It implements decentralized identity protocols and uses community-driven moderation tools to foster a healthy online environment.",
    tech: ["Next.js", "Prisma", "Redis", "Socket.io"],
    features: ["Real-time Messaging", "Decentralized Auth", "Community Governance", "Content Discovery Engine"],
    image: "https://images.unsplash.com/photo-1522542550221-31fd19255a7a",
    link: "#",
    github: "#"
  },
  {
    id: 5,
    title: "LMS Luminous",
    description: "Custom learning management system built for our own training center needs.",
    fullDescription: "A full-featured LMS designed to manage students, courses, and certifications. It includes a video streaming service, quiz management, and automated certification generation.",
    tech: ["React", "Express", "Firebase", "Mux"],
    features: ["Video Streaming", "Quiz System", "Student Dashboard", "Auto-Certificates"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8",
    link: "#",
    github: "#"
  },
  {
    id: 6,
    title: "AutoRent",
    description: "Modern car rental platform with real-time booking and document verification.",
    fullDescription: "AutoRent simplifies the vehicle hiring process with an integrated KYC system, real-time GPS tracking, and automated rental agreements.",
    tech: ["React Native", "Go", "ElasticSearch", "Google Maps"],
    features: ["Real-time Booking", "KYC Verification", "GPS Tracking", "In-app Chat"],
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe",
    link: "#",
    github: "#"
  },
  {
    id: 7,
    title: "Artisan Marketplace",
    description: "Connecting local craftsmen with global buyers through a curated marketplace.",
    fullDescription: "A niche e-commerce platform dedicated to handcrafted goods. It features vendor-specific dashboards and an international shipping integration.",
    tech: ["Vue.js", "Laravel", "MySQL", "Docker"],
    features: ["Vendor Dashboard", "Global Shipping", "Reviews System", "Wishlist & Coupons"],
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38",
    link: "#",
    github: "#"
  },
  {
    id: 8,
    title: "SkyPredict",
    description: "Weather forecasting and agricultural advisory system for modern farmers.",
    fullDescription: "SkyPredict uses meteorological data and soil sensors to provide precise agricultural advice, helping farmers optimize their yields and minimize waste.",
    tech: ["Python", "Flask", "IoT", "InfluxDB"],
    features: ["Local Weather Alerts", "Soil Sensor Sync", "Crop Recommendations", "Drought Prediction"],
    image: "https://images.unsplash.com/photo-1530667912788-f976e8ee0bd5",
    link: "#",
    github: "#"
  },
  {
    id: 9,
    title: "DevPortfolio Generator",
    description: "Automatic portfolio generation tool for developers linked with GitHub and LinkedIn.",
    fullDescription: "DevPortfolio Generator fetches data from various platforms to create a stunning, SEO-optimized portfolio website for developers in minutes.",
    tech: ["Node.js", "Cheerio", "Puppeteer", "Vercel"],
    features: ["GitHub Integration", "Auto-SEO", "Custom Domains", "Performance Monitoring"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    link: "#",
    github: "#"
  },
  {
    id: 10,
    title: "ZenTask",
    description: "Minimalist task management tool focusing on deep work and productivity.",
    fullDescription: "ZenTask eliminates distractions and focuses on the most important tasks. It includes a built-in Pomodoro timer and deep work scheduling features.",
    tech: ["Electron", "React", "Rust", "SQLite"],
    features: ["Focus Mode", "Pomodoro Timer", "Dark Mode", "Keyboard Shortcuts"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b",
    link: "#",
    github: "#"
  },
  {
    id: 11,
    title: "CryptoVoyager",
    description: "Real-time cryptocurrency analytics and portfolio tracking dashboard.",
    fullDescription: "Stay ahead of the crypto market with real-time price alerts, portfolio tracking, and sentiment analysis from various social sources.",
    tech: ["Next.js", "Web3.js", "Alchemy", "Chart.js"],
    features: ["Price Alerts", "Portfolio Sync", "Sentiment Analysis", "Swap Integration"],
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d",
    link: "#",
    github: "#"
  },
  {
    id: 12,
    title: "GourmetGuide",
    description: "Recipe discovery and meal planning platform for home cooks and chefs.",
    fullDescription: "Discover thousands of recipes, plan your meals for the week, and automatically generate grocery lists from your selected dishes.",
    tech: ["React", "Django", "PostgreSQL", "Cloudinary"],
    features: ["Meal Planner", "Grocery Generator", "User Recipes", "Advanced Filtering"],
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f",
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-2">Our Portfolio</h2>
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            Showcasing Our Creative Work
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            We've built over 10+ industry-level projects. Each one is a testament to our skills and learning curve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              className="glass rounded-3xl overflow-hidden border border-glass-border hover:border-primary/40 transition-all group"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="p-6">
                <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
                <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-mono text-primary/80 uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-[10px] font-mono text-gray-500">+{project.tech.length - 3} MORE</span>
                  )}
                </div>

                <button
                  onClick={() => {
                    setSelectedProject(project);
                    setIsModalOpen(true);
                  }}
                  className="w-full py-3 bg-white/5 border border-glass-border rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-primary hover:text-black transition-all group/btn"
                >
                  Project Details
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        project={selectedProject} 
      />
    </section>
  );
}
