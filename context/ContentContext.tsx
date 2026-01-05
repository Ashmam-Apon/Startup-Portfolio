import React, { createContext, useContext, useState, useEffect, PropsWithChildren } from 'react';
import { AppData, Theme, CompanyProfile, Product, HeroSlide } from '../types';
import { DEFAULT_DATA } from '../constants';

interface ContentContextType {
  data: AppData;
  theme: Theme;
  toggleTheme: () => void;
  updateCompany: (company: CompanyProfile) => void;
  updateHeroSlides: (slides: HeroSlide[]) => void;
  updateProducts: (products: Product[]) => void;
  resetData: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider = ({ children }: PropsWithChildren) => {
  // Initialize Theme
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('novus-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Initialize Data with Safety Checks
  const [data, setData] = useState<AppData>(() => {
    try {
      const savedData = localStorage.getItem('novus-data');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        // Merge with defaults to ensure all fields exist (handling structure updates)
        return {
          company: { ...DEFAULT_DATA.company, ...parsed.company },
          heroSlides: Array.isArray(parsed.heroSlides) ? parsed.heroSlides : DEFAULT_DATA.heroSlides,
          products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_DATA.products,
        };
      }
    } catch (e) {
      console.error("Failed to parse saved data, falling back to defaults", e);
    }
    return DEFAULT_DATA;
  });

  // Theme Side Effects
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('novus-theme', theme);
  }, [theme]);

  // Data Persistence
  useEffect(() => {
    localStorage.setItem('novus-data', JSON.stringify(data));
  }, [data]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const updateCompany = (company: CompanyProfile) => {
    setData(prev => ({ ...prev, company }));
  };

  const updateHeroSlides = (heroSlides: HeroSlide[]) => {
    setData(prev => ({ ...prev, heroSlides }));
  };

  const updateProducts = (products: Product[]) => {
    setData(prev => ({ ...prev, products }));
  };

  const resetData = () => {
    if(confirm("Are you sure you want to reset all content to default?")) {
      setData(DEFAULT_DATA);
    }
  };

  return (
    <ContentContext.Provider value={{ 
      data, 
      theme, 
      toggleTheme, 
      updateCompany, 
      updateHeroSlides, 
      updateProducts,
      resetData
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};