import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-cyan-400" />
              <div>
                <h3 className="text-lg font-bold text-white">CyberCrime Portal</h3>
                <p className="text-xs text-slate-300">Government of India</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Securing India's digital future through comprehensive cybercrime reporting and prevention.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-400 hover:text-cyan-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-cyan-400 transition-colors">About Us</Link></li>
              <li><Link to="/register-complaint" className="text-slate-400 hover:text-cyan-400 transition-colors">Register Complaint</Link></li>
              <li><Link to="/track-complaint" className="text-slate-400 hover:text-cyan-400 transition-colors">Track Complaint</Link></li>
              <li><Link to="/cyber-volunteers" className="text-slate-400 hover:text-cyan-400 transition-colors">Cyber Volunteers</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/report-suspect" className="text-slate-400 hover:text-cyan-400 transition-colors">Report Suspect</Link></li>
              <li><Link to="/learning-corner" className="text-slate-400 hover:text-cyan-400 transition-colors">Learning Corner</Link></li>
              <li><Link to="/chatbot" className="text-slate-400 hover:text-cyan-400 transition-colors">Cyber Mitra AI</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-cyan-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-cyan-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-cyan-400" />
                <span className="text-slate-400">1930 (National Helpline)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="text-slate-400">helpdesk.cybercrime@gov.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span className="text-slate-400">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-slate-400">
              © 2024 Government of India. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-slate-400 hover:text-cyan-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-slate-400 hover:text-cyan-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
          
          {/* About the Developer */}
          <div className="border-t border-slate-800 mt-6 pt-6">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
              <img 
                src="siddpassportsize.jpg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
                alt="Developer"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-center md:text-left">
                <p className="text-sm text-slate-400">
                  <span className="font-medium">About the Developer:</span> Siddharth Singh Passionate full-stack developer creating secure, scalable solutions for government and enterprise applications.
                </p>
                <a 
                  href="https://siddsingh.mystrikingly.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
                >
                  Learn more about the developer →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};