import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ChatbotWidget from './components/ChatbotWidget';

// Pages
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PricingPage from './pages/PricingPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState({ page: 'home', id: null });
  const [selectedModalProject, setSelectedModalProject] = useState(null);
  const [prefilledScope, setPrefilledScope] = useState(null);

  // Clean URL Routing (No '#' symbol)
  useEffect(() => {
    const handleLocation = () => {
      let path = window.location.pathname.replace(/^\/+/, '');
      
      // Auto-clean legacy hash if user visits with '#'
      if (!path && window.location.hash) {
        path = window.location.hash.replace('#', '').replace(/^\/+/, '');
        window.history.replaceState(null, '', path ? `/${path}` : '/');
      }

      if (!path) {
        setCurrentRoute({ page: 'home', id: null });
      } else if (path.startsWith('service/')) {
        setCurrentRoute({ page: 'service-detail', id: path.split('/')[1] });
      } else if (path.startsWith('project/')) {
        setCurrentRoute({ page: 'project-detail', id: path.split('/')[1] });
      } else if (['services', 'projects', 'about', 'contact', 'pricing'].includes(path)) {
        setCurrentRoute({ page: path, id: null });
      } else {
        // Fallback for homepage anchor targets (e.g. #architecture, #protocol)
        setCurrentRoute({ page: 'home', id: null });
        setTimeout(() => {
          const el = document.getElementById(path);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  const navigateTo = (page, targetOrId = null) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let newUrl = '/';
    if (page === 'service-detail') {
      newUrl = `/service/${targetOrId}`;
      window.history.pushState(null, '', newUrl);
      setCurrentRoute({ page: 'service-detail', id: targetOrId });
    } else if (page === 'project-detail') {
      newUrl = `/project/${targetOrId}`;
      window.history.pushState(null, '', newUrl);
      setCurrentRoute({ page: 'project-detail', id: targetOrId });
    } else if (page === 'home' && targetOrId) {
      if (currentRoute.page !== 'home') {
        window.history.pushState(null, '', '/');
        setCurrentRoute({ page: 'home', id: null });
        setTimeout(() => {
          const el = document.querySelector(targetOrId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const el = document.querySelector(targetOrId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      newUrl = page === 'home' ? '/' : `/${page}`;
      window.history.pushState(null, '', newUrl);
      setCurrentRoute({ page, id: null });
    }
  };

  const handleOpenContact = () => {
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col font-sans selection:bg-[#FF5E2B] selection:text-white">
      {/* Top Fixed Navigation Bar */}
      <Navbar 
        currentPage={currentRoute.page}
        onNavigate={navigateTo}
        onOpenContact={handleOpenContact}
      />

      {/* Dynamic Page Router */}
      <main className="flex-1">
        {currentRoute.page === 'home' && (
          <HomePage 
            onOpenContact={handleOpenContact}
            onSelectProject={(proj) => setSelectedModalProject(proj)}
            onNavigateService={(id) => navigateTo('service-detail', id)}
            onNavigateProject={(id) => navigateTo('project-detail', id)}
          />
        )}

        {currentRoute.page === 'services' && (
          <ServicesPage 
            onNavigateService={(id) => navigateTo('service-detail', id)}
            onOpenContact={handleOpenContact}
          />
        )}

        {currentRoute.page === 'service-detail' && (
          <ServiceDetailPage 
            serviceId={currentRoute.id}
            onBack={() => navigateTo('services')}
            onOpenContact={handleOpenContact}
          />
        )}

        {currentRoute.page === 'projects' && (
          <ProjectsPage 
            onNavigateProject={(id) => navigateTo('project-detail', id)}
            onSelectProject={(proj) => setSelectedModalProject(proj)}
            onOpenContact={handleOpenContact}
          />
        )}

        {currentRoute.page === 'project-detail' && (
          <ProjectDetailPage 
            projectId={currentRoute.id}
            onBack={() => navigateTo('projects')}
            onOpenContact={handleOpenContact}
          />
        )}

        {currentRoute.page === 'about' && (
          <AboutPage 
            onOpenContact={handleOpenContact}
          />
        )}

        {currentRoute.page === 'contact' && (
          <ContactPage 
            prefilledScope={prefilledScope}
          />
        )}

        {currentRoute.page === 'pricing' && (
          <PricingPage 
            onOpenContact={handleOpenContact}
          />
        )}
      </main>

      {/* Global Architectural Footer */}
      <Footer 
        onNavigate={navigateTo}
        onOpenContact={handleOpenContact}
      />

      {/* Quick Specs Case Study Modal */}
      {selectedModalProject && (
        <ProjectModal
          project={selectedModalProject}
          onClose={() => setSelectedModalProject(null)}
          onEngage={() => {
            setSelectedModalProject(null);
            handleOpenContact();
          }}
        />
      )}

      {/* Floating Chatbot Widget on Bottom Right */}
      <ChatbotWidget 
        onOpenContact={handleOpenContact}
      />
    </div>
  );
}