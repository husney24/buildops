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
  const [servicesCategory, setServicesCategory] = useState('all');
  const [selectedModalProject, setSelectedModalProject] = useState(null);
  const [prefilledScope, setPrefilledScope] = useState(null);

  // Clean URL Routing
  useEffect(() => {
    const handleLocation = () => {
      let path = window.location.pathname.replace(/^\/+/, '');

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
      } else if (['services', 'projects', 'about', 'contact', 'engagement', 'pricing'].includes(path)) {
        setCurrentRoute({ page: path === 'pricing' ? 'engagement' : path, id: null });
      } else {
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
    } else if (page === 'services') {
      setServicesCategory(targetOrId || 'all');
      window.history.pushState(null, '', '/services');
      setCurrentRoute({ page: 'services', id: null });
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
      const normalizedPage = page === 'pricing' ? 'engagement' : page;
      newUrl = normalizedPage === 'home' ? '/' : `/${normalizedPage}`;
      window.history.pushState(null, '', newUrl);
      setCurrentRoute({ page: normalizedPage, id: null });
    }
  };

  const handleOpenContact = () => {
    navigateTo('contact');
  };

  const handleOpenContactWithScope = (scope) => {
    setPrefilledScope(scope);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col font-sans selection:bg-[#FF5E2B] selection:text-white">
      <Navbar
        currentPage={currentRoute.page}
        onNavigate={navigateTo}
        onOpenContact={handleOpenContact}
      />

      <main className="flex-1">
        {currentRoute.page === 'home' && (
          <HomePage
            onOpenContact={handleOpenContact}
            onOpenContactWithScope={handleOpenContactWithScope}
            onSelectProject={(proj) => setSelectedModalProject(proj)}
            onNavigateService={(id) => navigateTo('service-detail', id)}
            onNavigateProject={(id) => navigateTo('project-detail', id)}
            onNavigate={navigateTo}
          />
        )}

        {currentRoute.page === 'services' && (
          <ServicesPage
            initialCategory={servicesCategory}
            onNavigateService={(id) => navigateTo('service-detail', id)}
            onOpenContact={handleOpenContact}
            onOpenContactWithScope={handleOpenContactWithScope}
          />
        )}

        {currentRoute.page === 'service-detail' && (
          <ServiceDetailPage
            serviceId={currentRoute.id}
            onBack={() => navigateTo('services', 'all')}
            onOpenContact={handleOpenContact}
            onOpenContactWithScope={handleOpenContactWithScope}
            onNavigateService={(id) => navigateTo('service-detail', id)}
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
            onOpenContactWithScope={handleOpenContactWithScope}
          />
        )}

        {currentRoute.page === 'about' && (
          <AboutPage
            onOpenContact={handleOpenContact}
            onNavigate={navigateTo}
          />
        )}

        {currentRoute.page === 'contact' && (
          <ContactPage
            prefilledScope={prefilledScope}
          />
        )}

        {currentRoute.page === 'engagement' && (
          <PricingPage
            onOpenContact={handleOpenContact}
            onOpenContactWithScope={handleOpenContactWithScope}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenContact={handleOpenContact}
      />

      {selectedModalProject && (
        <ProjectModal
          project={selectedModalProject}
          onClose={() => setSelectedModalProject(null)}
          onEngage={() => {
            setSelectedModalProject(null);
            handleOpenContactWithScope({ projectType: selectedModalProject.title });
          }}
        />
      )}

      <ChatbotWidget
        onOpenContact={handleOpenContact}
      />
    </div>
  );
}
