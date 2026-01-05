import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { useContent } from '../context/ContentContext';
import { Sun, Moon, Send, Menu, X, Lock } from 'lucide-react';

export const PublicHome: React.FC = () => {
  const { theme, toggleTheme, data } = useContent();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-dark-bg/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="text-2xl font-bold text-gray-900 dark:text-white tracking-tighter">
                {data.company.name}<span className="text-primary-600">.</span>
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 text-sm font-medium transition-colors">Home</a>
              <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 text-sm font-medium transition-colors">Company</a>
              <a href="#products" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 text-sm font-medium transition-colors">Products</a>
              <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 text-sm font-medium transition-colors">Contact</a>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-gray-700" />}
              </button>
              
              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
                aria-label="Open Menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-dark-card border-b border-gray-200 dark:border-gray-700 shadow-xl animate-fade-in">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary-600">Home</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary-600">Company</a>
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary-600">Products</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary-600">Contact</a>
            </div>
          </div>
        )}
      </nav>

      <main className="pt-16 flex-grow">
        <Hero />
        <About />
        <Projects />

        {/* Simple Contact Section */}
        <section id="contact" className="py-24 bg-white dark:bg-dark-bg transition-colors">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Partner with us</h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Ready to accelerate your business with {data.company.name}?
            </p>
            <div className="mt-8">
              <a 
                href={`mailto:${data.company.email}`}
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-white bg-primary-600 hover:bg-primary-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <Send className="mr-2 h-5 w-5" />
                Contact Sales
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} {data.company.name}. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href={data.company.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary-500 transition-colors">LinkedIn</a>
            <a href={data.company.twitter} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary-500 transition-colors">Twitter</a>
            <div className="border-l border-gray-300 dark:border-gray-700 h-4 mx-2"></div>
             <a 
               href="#/admin" 
               className="text-gray-400 hover:text-primary-500 transition-colors p-2" 
               title="Admin Access"
               onClick={(e) => {
                 // Ensure navigation happens even if default prevention occurs elsewhere
                 window.location.hash = '#/admin';
               }}
             >
               <Lock className="h-4 w-4" />
             </a>
          </div>
        </div>
      </footer>
    </div>
  );
};