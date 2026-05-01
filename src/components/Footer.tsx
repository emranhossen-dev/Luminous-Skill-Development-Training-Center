import Link from "next/link";
import { MessageCircle, Globe, Camera, Briefcase, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-glass-border pt-16 pb-8" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://i.ibb.co.com/d063XCPx/logo.jpg"
                alt="Luminous Logo"
                className="h-12 w-12 rounded-full border border-primary/50 shadow-[0_0_10px_rgba(0,240,255,0.3)]"
              />
              <span className="font-bold text-2xl tracking-tight text-white">
                Luminous
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering the next generation of tech professionals with cutting-edge skills, expert mentorship, and real-world projects.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-colors">
                <Briefcase className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Our Courses</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Mentors</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Success Stories</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Contact Us</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">FAQs</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Terms & Conditions</Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  123 Tech Avenue, Silicon Valley, CA 94025, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-400 text-sm">
                  +1 (800) 123-4567
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-400 text-sm">
                  info@luminousskill.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Luminous Skill Development Training Center. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-gray-600">Built with Next.js & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
