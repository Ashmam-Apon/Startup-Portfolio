import React, { useEffect, useState } from 'react';
import { PublicHome } from './pages/PublicHome';
import { AdminDashboard } from './pages/AdminDashboard';
import { ContentProvider } from './context/ContentContext';

const Router: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };
    
    // Bind event listener
    window.addEventListener('hashchange', handleHashChange);
    
    // Cleanup
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Simple routing logic
  if (route === '#/admin' || route.startsWith('#/admin')) {
    return <AdminDashboard />;
  }

  return <PublicHome />;
};

export default function App() {
  return (
    <ContentProvider>
      <Router />
    </ContentProvider>
  );
}