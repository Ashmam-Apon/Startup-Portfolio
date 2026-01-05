import React from 'react';
import { useContent } from '../context/ContentContext';
import { FileText, MapPin, Mail, Phone, Linkedin, Twitter, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  const { data } = useContent();
  const { company } = data;

  return (
    <section id="about" className="py-24 bg-white dark:bg-dark-bg transition-colors relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-50 dark:bg-primary-900/10 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Company Image / Team Photo */}
          <div className="order-2 lg:order-1 relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src={company.logoUrl} 
                alt={company.name} 
                className="w-full h-full object-cover aspect-video"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/40 to-transparent"></div>
            </div>
             <div className="absolute -bottom-6 -right-6 bg-white dark:bg-dark-card p-6 rounded-lg shadow-xl hidden md:block">
                <p className="text-4xl font-bold text-primary-600">2024</p>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Founded</p>
             </div>
          </div>

          {/* Text Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 text-sm font-medium mb-4">
                Who We Are
              </div>
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                {company.name}
              </h2>
              <p className="mt-2 text-xl text-primary-600 dark:text-primary-400 font-medium">{company.tagline}</p>
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed border-l-4 border-primary-500 pl-6">
              {company.mission}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-primary-500 flex-shrink-0" />
                {company.address}
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-primary-500 flex-shrink-0" />
                {company.email}
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-primary-500 flex-shrink-0" />
                {company.phone}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100 dark:border-gray-800">
              <a 
                href={company.deckUrl} 
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-primary-600 hover:bg-primary-700 transition-all hover:shadow-lg"
              >
                <FileText className="mr-2 h-5 w-5" />
                Pitch Deck
              </a>
              
              <div className="flex space-x-2">
                <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 hover:text-primary-600 dark:hover:text-white transition-colors" title="LinkedIn profile" aria-label="LinkedIn profile">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href={company.twitter} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 hover:text-primary-600 dark:hover:text-white transition-colors" title="Twitter profile" aria-label="Twitter profile">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
