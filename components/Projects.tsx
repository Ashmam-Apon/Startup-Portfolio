import React from 'react';
import { useContent } from '../context/ContentContext';
import { ExternalLink, BookOpen, ArrowUpRight } from 'lucide-react';

export const Projects: React.FC = () => {
  const { data } = useContent();

  return (
    <section id="products" className="py-24 bg-gray-50 dark:bg-[#0b1120] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm">Innovation</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Our Solutions</p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 mx-auto">
            Cutting-edge products designed to scale with your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.products.map((product) => (
            <div 
              key={product.id} 
              className="flex flex-col bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-0 right-0 p-4">
                  <div className="bg-white/90 dark:bg-black/80 backdrop-blur text-xs font-bold px-3 py-1 rounded-full shadow-sm text-gray-900 dark:text-white uppercase tracking-wider">
                    {product.features[0] || 'Product'}
                  </div>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed flex-grow">
                  {product.description}
                </p>
                
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {product.features.map(feature => (
                      <span key={feature} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-semibold rounded-md">
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-6">
                    <div className="flex space-x-4">
                      {product.demoLink && (
                        <a href={product.demoLink} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" title="View demo" aria-label="View demo">
                          <ExternalLink className="h-4 w-4 mr-1" /> Demo
                        </a>
                      )}
                      {product.docLink && (
                        <a href={product.docLink} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" title="View documentation" aria-label="View documentation">
                          <BookOpen className="h-4 w-4 mr-1" /> Docs
                        </a>
                      )}
                    </div>
                    <a href={product.demoLink || '#'} className="p-2 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 group-hover:bg-primary-600 group-hover:text-white transition-all" title="View product details" aria-label="View product details">
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
