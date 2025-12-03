import { Brain } from 'lucide-react';
import React from 'react'
import { NavLink } from 'react-router'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{backgroundColor: '#00246B'}}>
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">EduGuide.ai</span>
            </div>
            <p className="text-sm">Empowering learners worldwide with AI-powered education solutions.</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/" className="hover:text-white transition-colors">Home</NavLink></li>
              <li><NavLink to="/courses" className="hover:text-white transition-colors">Courses</NavLink></li>
              <li><NavLink to="/career-advice" className="hover:text-white transition-colors">Career Advice</NavLink></li>
              <li><NavLink to="/practice-exam" className="hover:text-white transition-colors">Practice Exam</NavLink></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/blogs" className="hover:text-white transition-colors">Blogs</NavLink></li>
              <li><NavLink to="/doubt-solver" className="hover:text-white transition-colors">Doubt Solver</NavLink></li>
              <li><NavLink to="/help" className="hover:text-white transition-colors">Help & Support</NavLink></li>
              <li><NavLink to="/dashboard" className="hover:text-white transition-colors">Dashboard</NavLink></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Get Started</h4>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/auth/register" className="hover:text-white transition-colors">Create Account</NavLink></li>
              <li><NavLink to="/auth/login" className="hover:text-white transition-colors">Sign In</NavLink></li>
              <li><NavLink to="/courses" className="hover:text-white transition-colors">Browse Courses</NavLink></li>
          
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 EduGuide.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer
