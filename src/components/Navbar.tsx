"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const courseTypes = [
  { name: "Recorded Course", href: "/courses/recorded" },
  { name: "Online Live Course", href: "/courses/online" },
  { name: "Offline Course", href: "/courses/offline" },
  { name: "Asset Project Free Course", href: "/courses/asset" },
  { name: "Government Batch", href: "/courses/govt" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-primary/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'glass border-b border-glass-border'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <img
              src="https://i.ibb.co.com/d063XCPx/logo.jpg"
              alt="Luminous Logo"
              className="h-10 w-10 rounded-full border border-primary/50 shadow-[0_0_10px_rgba(0,240,255,0.3)]"
            />
            <Link href="/" className="font-bold text-xl tracking-tight">
              Luminous <span className="text-primary">Skill Center</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              
              {/* Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button className="flex items-center hover:text-primary transition-colors py-2">
                  Course <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-56 rounded-md shadow-lg glass ring-1 ring-black ring-opacity-5"
                    >
                      <div className="py-1" role="menu">
                        {courseTypes.map((course) => (
                          <Link
                            key={course.name}
                            href={course.href}
                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-primary transition-colors"
                          >
                            {course.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="#about" className="hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#contact" className="hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Login Button */}
          <div className="hidden md:block">
            <Link href="/login">
              <button className="bg-primary/10 text-primary border border-primary/50 hover:bg-primary hover:text-black transition-all px-6 py-2 rounded-full font-medium shadow-[0_0_15px_rgba(0,240,255,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]">
                Login
              </button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass border-t border-glass-border overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5 hover:text-primary">
                Home
              </Link>
              <div className="px-3 py-2">
                <div className="text-base font-medium text-white mb-2">Courses</div>
                <div className="pl-4 space-y-2 border-l border-glass-border">
                  {courseTypes.map((course) => (
                    <Link
                      key={course.name}
                      href={course.href}
                      className="block text-sm text-gray-300 hover:text-primary"
                    >
                      {course.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="#about" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5 hover:text-primary">
                About
              </Link>
              <Link href="#contact" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5 hover:text-primary">
                Contact
              </Link>
              <div className="px-3 py-3">
                <Link href="/login" className="w-full block">
                  <button className="w-full bg-primary/10 text-primary border border-primary/50 hover:bg-primary hover:text-black transition-all px-6 py-2 rounded-full font-medium">
                    Login
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
