import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { enhanceText } from '../services/geminiService';
import { 
  Save, 
  Wand2, 
  Trash2, 
  Plus, 
  Layout, 
  Building2, 
  Box, 
  LogOut,
  Image as ImageIcon,
  Lock,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { Product, HeroSlide } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    data, 
    updateCompany, 
    updateHeroSlides, 
    updateProducts, 
    resetData 
  } = useContent();

  const [activeTab, setActiveTab] = useState<'company' | 'hero' | 'products'>('company');
  const [loadingAi, setLoadingAi] = useState<string | null>(null);

  // --- Authentication State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin123') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password');
    }
  };

  // --- Styles ---
  const inputClass = "w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm text-sm";
  const labelClass = "block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5";
  const cardClass = "bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-all hover:shadow-md";
  const buttonSecondaryClass = "px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors shadow-sm";

  // --- Handlers ---

  const handleAiEnhance = async (text: string, context: string, field: string, updateCb: (txt: string) => void) => {
    setLoadingAi(field);
    const enhanced = await enhanceText(text, context);
    updateCb(enhanced);
    setLoadingAi(null);
  };

  const handleCompanyChange = (field: string, value: string) => {
    if (!data.company) return;
    updateCompany({ ...data.company, [field]: value });
  };

  const handleProductChange = (id: string, field: keyof Product, value: any) => {
    if (!data.products) return;
    const updated = data.products.map(p => p.id === id ? { ...p, [field]: value } : p);
    updateProducts(updated);
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      title: "New Product",
      description: "Describe your product...",
      features: ["Feature 1"],
      imageUrl: "https://picsum.photos/600/400",
    };
    const currentProducts = data.products || [];
    updateProducts([...currentProducts, newProduct]);
  };

  const removeProduct = (id: string) => {
    if (!data.products) return;
    updateProducts(data.products.filter(p => p.id !== id));
  };

  const handleSlideChange = (id: string, field: keyof HeroSlide, value: string) => {
    if (!data.heroSlides) return;
    const updated = data.heroSlides.map(s => s.id === id ? { ...s, [field]: value } : s);
    updateHeroSlides(updated);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Authentication View ---
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] min-h-screen bg-gray-50 dark:bg-dark-bg flex items-center justify-center p-4 transition-colors">
        <div className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100 dark:border-gray-700 animate-fade-in-up">
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center mb-6 text-primary-600 dark:text-primary-400 transform rotate-3">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Admin Access</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Enter password to manage portfolio</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Password"
                className={inputClass}
                autoFocus
                title="Enter admin password"
                aria-label="Admin password"
              />
              {authError && <p className="text-red-500 text-xs mt-2 ml-1 animate-pulse font-medium">{authError}</p>}
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-bold text-md transition-all shadow-lg hover:shadow-primary-500/25 active:scale-95"
            >
              Unlock Dashboard <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </form>
          <div className="mt-8 text-center">
            <a href="#/" className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 flex items-center justify-center gap-1 transition-colors">
              <LogOut className="w-3 h-3" /> Return to Website
            </a>
          </div>
        </div>
      </div>
    );
  }

  // --- Safety Check for Data ---
  if (!data || !data.company) {
    return <div className="p-8 text-center dark:text-white">Loading data...</div>;
  }

  // --- Render Functions ---

  const renderCompanyEdit = () => (
    <div className="space-y-8 animate-fade-in">
      <div className={cardClass}>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6 flex items-center">
          <Building2 className="w-5 h-5 mr-2 text-primary-500" /> 
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Company Name</label>
            <input 
              type="text" 
              value={data.company.name || ''} 
              onChange={(e) => handleCompanyChange('name', e.target.value)}
              className={inputClass}
              title="Enter company name"
              aria-label="Company name"
            />
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input 
              type="text" 
              value={data.company.tagline || ''} 
              onChange={(e) => handleCompanyChange('tagline', e.target.value)}
              className={inputClass}
              title="Enter company tagline"
              aria-label="Company tagline"
            />
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-between items-center mb-1.5">
            <label className={labelClass}>Mission Statement</label>
            <button 
              onClick={() => handleAiEnhance(data.company.mission, "Inspiring mission statement for a startup company", 'mission', (txt) => handleCompanyChange('mission', txt))}
              disabled={loadingAi === 'mission'}
              className="text-xs flex items-center px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-md hover:bg-primary-100 transition-colors"
            >
              <Wand2 className={`w-3 h-3 mr-1.5 ${loadingAi === 'mission' ? 'animate-spin' : ''}`} />
              {loadingAi === 'mission' ? 'Enhancing...' : 'AI Enhance'}
            </button>
          </div>
          <textarea 
            rows={4}
            value={data.company.mission || ''} 
            onChange={(e) => handleCompanyChange('mission', e.target.value)}
            className={inputClass}
            title="Enter company mission statement"
            aria-label="Company mission"
          />
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Contact & Social</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Support Email</label>
            <input 
              type="text" 
              value={data.company.email || ''} 
              onChange={(e) => handleCompanyChange('email', e.target.value)}
              className={inputClass}
              title="Enter company email"
              aria-label="Support email"
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input 
              type="text" 
              value={data.company.phone || ''} 
              onChange={(e) => handleCompanyChange('phone', e.target.value)}
              className={inputClass}
              title="Enter company phone number"
              aria-label="Company phone"
            />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>HQ Address</label>
            <input 
              type="text" 
              value={data.company.address || ''} 
              onChange={(e) => handleCompanyChange('address', e.target.value)}
              className={inputClass}
              title="Enter company headquarters address"
              aria-label="Headquarters address"
            />
          </div>
           <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input 
              type="text" 
              value={data.company.linkedin || ''} 
              onChange={(e) => handleCompanyChange('linkedin', e.target.value)}
              className={inputClass}
              title="Enter LinkedIn URL"
              aria-label="LinkedIn URL"
            />
          </div>
           <div>
            <label className={labelClass}>Twitter / X URL</label>
            <input 
              type="text" 
              value={data.company.twitter || ''} 
              onChange={(e) => handleCompanyChange('twitter', e.target.value)}
              className={inputClass}
              title="Enter Twitter/X URL"
              aria-label="Twitter/X URL"
            />
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Brand Assets</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelClass}>Company Logo URL</label>
            <div className="flex gap-2 mb-4">
               <input 
                type="text" 
                value={data.company.logoUrl || ''} 
                onChange={(e) => handleCompanyChange('logoUrl', e.target.value)}
                className={inputClass}
                placeholder="https://..."
                title="Enter logo URL"
                aria-label="Logo URL"
              />
              <label className="cursor-pointer bg-gray-100 dark:bg-gray-700 px-4 flex items-center justify-center rounded-lg hover:bg-gray-200 transition border border-gray-200 dark:border-gray-600" title="Upload logo image">
                <ImageIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, (url) => handleCompanyChange('logoUrl', url))} title="Upload logo" aria-label="Upload logo" />
              </label>
            </div>
            <div className="h-40 w-full bg-gray-50 dark:bg-black/20 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden">
               <img src={data.company.logoUrl} alt="Preview" className="max-h-full max-w-full object-contain" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Pitch Deck PDF URL</label>
             <div className="flex gap-2 mb-4">
               <input 
                type="text" 
                value={data.company.deckUrl || ''} 
                onChange={(e) => handleCompanyChange('deckUrl', e.target.value)}
                className={inputClass}
                placeholder="https://..."
                title="Enter pitch deck URL"
                aria-label="Pitch deck URL"
              />
               <label className="cursor-pointer bg-gray-100 dark:bg-gray-700 px-4 flex items-center justify-center rounded-lg hover:bg-gray-200 transition border border-gray-200 dark:border-gray-600" title="Upload pitch deck">
                <ImageIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <input type="file" className="hidden" accept=".pdf" onChange={(e) => handleImageUpload(e, (url) => handleCompanyChange('deckUrl', url))} title="Upload deck" aria-label="Upload deck" />
              </label>
            </div>
            <div className="p-4 bg-primary-50 dark:bg-primary-900/10 rounded-lg border border-primary-100 dark:border-primary-800 text-sm text-primary-700 dark:text-primary-300">
              <p>Ensure this URL is publicly accessible or upload a PDF to convert it to a data URI.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductsEdit = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
           <h3 className="text-lg font-medium dark:text-white">Product Catalog</h3>
           <p className="text-sm text-gray-500 dark:text-gray-400">Manage your product showcase</p>
        </div>
        <button 
          onClick={addProduct}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition shadow-lg shadow-primary-500/30"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Product
        </button>
      </div>
      
      {(data.products || []).map((product, index) => (
        <div key={product.id} className={cardClass}>
          <div className="flex justify-between items-start mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm font-bold text-gray-500">
                 {index + 1}
               </div>
               <h4 className="text-md font-bold text-gray-800 dark:text-gray-200">{product.title || 'Untitled Product'}</h4>
             </div>
             <button onClick={() => removeProduct(product.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1" title="Delete product" aria-label="Delete product">
               <Trash2 className="w-5 h-5" />
             </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
             <div>
              <label className={labelClass}>Product Title</label>
              <input 
                value={product.title || ''}
                onChange={(e) => handleProductChange(product.id, 'title', e.target.value)}
                className={inputClass}
                title="Enter product title"
                aria-label="Product title"
              />
             </div>
             <div>
              <label className={labelClass}>Image URL</label>
              <input 
                value={product.imageUrl || ''}
                onChange={(e) => handleProductChange(product.id, 'imageUrl', e.target.value)}
                className={inputClass}
                title="Enter product image URL"
                aria-label="Product image URL"
              />
             </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-1.5">
              <label className={labelClass}>Description</label>
              <button 
                onClick={() => handleAiEnhance(product.description, `Marketing description for product: ${product.title}`, `desc-${product.id}`, (txt) => handleProductChange(product.id, 'description', txt))}
                disabled={loadingAi === `desc-${product.id}`}
                className="text-xs flex items-center px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-md hover:bg-primary-100 transition-colors"
              >
                <Wand2 className={`w-3 h-3 mr-1.5 ${loadingAi === `desc-${product.id}` ? 'animate-spin' : ''}`} />
                AI Refine
              </button>
            </div>
            <textarea 
              rows={3}
              value={product.description || ''}
              onChange={(e) => handleProductChange(product.id, 'description', e.target.value)}
              className={inputClass}
              title="Enter product description"
              aria-label="Product description"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Features (comma separated)</label>
              <input 
                value={product.features ? product.features.join(', ') : ''}
                onChange={(e) => handleProductChange(product.id, 'features', e.target.value.split(',').map(t => t.trim()))}
                className={inputClass}
                title="Enter product features"
                aria-label="Product features"
                placeholder="e.g. AI, Cloud, Enterprise"
              />
            </div>
            <div>
              <label className={labelClass}>Action Links</label>
              <div className="flex gap-3">
                <input 
                  placeholder="Demo URL"
                  value={product.demoLink || ''}
                  onChange={(e) => handleProductChange(product.id, 'demoLink', e.target.value)}
                  className={inputClass}
                  title="Enter demo link"
                  aria-label="Demo link"
                />
                 <input 
                  placeholder="Docs URL"
                  value={product.docLink || ''}
                  onChange={(e) => handleProductChange(product.id, 'docLink', e.target.value)}
                  className={inputClass}
                  title="Enter documentation link"
                  aria-label="Documentation link"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderHeroEdit = () => (
    <div className="space-y-8 animate-fade-in">
       <div>
           <h3 className="text-lg font-medium dark:text-white">Homepage Hero</h3>
           <p className="text-sm text-gray-500 dark:text-gray-400">Edit the sliding carousel on your landing page</p>
        </div>

      {(data.heroSlides || []).map((slide, index) => (
        <div key={slide.id} className={cardClass}>
           <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
             <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-sm font-bold text-primary-600 dark:text-primary-400">
                 {index + 1}
             </div>
             <h4 className="text-md font-bold text-gray-800 dark:text-gray-200">Slide Configuration</h4>
           </div>

           <div className="space-y-6">
             <div>
                <label className={labelClass}>Headline</label>
                <input 
                  value={slide.title || ''}
                  onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)}
                  className={`${inputClass} font-medium text-lg`}
                  title="Enter slide headline"
                  aria-label="Slide headline"
                />
             </div>
             <div>
                <label className={labelClass}>Subtext</label>
                <textarea 
                  rows={2}
                  value={slide.subtitle || ''}
                  onChange={(e) => handleSlideChange(slide.id, 'subtitle', e.target.value)}
                  className={inputClass}
                  title="Enter slide subtitle"
                  aria-label="Slide subtitle"
                />
             </div>
             <div>
                <label className={labelClass}>Background Image URL</label>
                <input 
                  value={slide.imageUrl || ''}
                  onChange={(e) => handleSlideChange(slide.id, 'imageUrl', e.target.value)}
                  className={inputClass}
                  title="Enter background image URL"
                  aria-label="Background image URL"
                />
                {slide.imageUrl && (
                  <div className="mt-2 h-24 w-full rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden relative group">
                    <img src={slide.imageUrl} alt="preview" className="w-full h-full object-cover opacity-75" />
                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold drop-shadow-md">Preview</div>
                  </div>
                )}
             </div>
             <div className="grid grid-cols-2 gap-6">
               <div>
                  <label className={labelClass}>CTA Button Text</label>
                  <input 
                    value={slide.ctaText || ''}
                    onChange={(e) => handleSlideChange(slide.id, 'ctaText', e.target.value)}
                    className={inputClass}
                    title="Enter button text"
                    aria-label="CTA button text"
                  />
               </div>
               <div>
                  <label className={labelClass}>CTA Link</label>
                  <input 
                    value={slide.ctaLink || ''}
                    onChange={(e) => handleSlideChange(slide.id, 'ctaLink', e.target.value)}
                    className={inputClass}
                    title="Enter button link"
                    aria-label="CTA link"
                  />
               </div>
             </div>
           </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-screen bg-gray-50 dark:bg-black/50 flex flex-col md:flex-row transition-colors overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white dark:bg-dark-card border-r border-gray-200 dark:border-gray-800 flex-shrink-0 flex flex-col h-auto md:h-full z-20 shadow-xl md:shadow-none">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
             <Layout className="w-6 h-6" />
             <span className="font-bold text-xl tracking-tight">Novus CMS</span>
          </div>
          <p className="text-xs text-gray-400 mt-1 pl-8">v1.0.4 • Startup Edition</p>
        </div>
        
        <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
          <div className="mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Content Modules</div>
          <button 
            onClick={() => setActiveTab('company')}
            className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${activeTab === 'company' ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'}`}
          >
            <Building2 className={`mr-3 h-5 w-5 transition-colors ${activeTab === 'company' ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'}`} /> 
            Company Info
            {activeTab === 'company' && <ChevronRight className="ml-auto w-4 h-4 opacity-50" />}
          </button>
          <button 
            onClick={() => setActiveTab('hero')}
            className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${activeTab === 'hero' ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'}`}
          >
            <Layout className={`mr-3 h-5 w-5 transition-colors ${activeTab === 'hero' ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'}`} /> 
            Homepage Hero
            {activeTab === 'hero' && <ChevronRight className="ml-auto w-4 h-4 opacity-50" />}
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${activeTab === 'products' ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'}`}
          >
            <Box className={`mr-3 h-5 w-5 transition-colors ${activeTab === 'products' ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'}`} /> 
            Products
            {activeTab === 'products' && <ChevronRight className="ml-auto w-4 h-4 opacity-50" />}
          </button>
        </nav>
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20">
           <a href="#/" className={buttonSecondaryClass + " w-full flex items-center justify-center mb-2"}>
             <LogOut className="mr-2 h-4 w-4" /> Exit Admin
           </a>
           <button onClick={resetData} className="w-full px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 dark:bg-red-900/10 dark:hover:bg-red-900/20 rounded-lg transition-colors border border-transparent">
             Reset to Defaults
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-full scroll-smooth bg-gray-50 dark:bg-dark-bg">
        <div className="max-w-4xl mx-auto pb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 animate-fade-in">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white capitalize tracking-tight">{activeTab === 'hero' ? 'Homepage Hero' : activeTab === 'products' ? 'Product Catalog' : 'Company Profile'}</h1>
              <p className="mt-1 text-base text-gray-500 dark:text-gray-400">Manage and update your website content in real-time.</p>
            </div>
            <div className="flex items-center space-x-2 text-green-700 text-xs font-semibold bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full border border-green-200 dark:border-green-800 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>Changes Auto-saved</span>
            </div>
          </div>

          <div className="space-y-6">
            {activeTab === 'company' && renderCompanyEdit()}
            {activeTab === 'hero' && renderHeroEdit()}
            {activeTab === 'products' && renderProductsEdit()}
          </div>
        </div>
      </main>
    </div>
  );
};