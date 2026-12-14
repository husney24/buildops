import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import { applySeoMeta, buildCanonicalUrl, buildBreadcrumbSchema } from './utils/seo';
import {
  serviceCategories,
  servicesData,
  legacyServiceSlugMap,
  projectsData,
  legacyProjectSlugMap,
  homeFaqs,
} from './data/siteData';
import { blogPosts } from './data/blogData';

const CONSENT_KEY = 'buildopstech_cookie_consent_v1';

const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));

function parsePath(rawPath) {
  const clean = rawPath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!clean) return { page: 'home', id: null };

  if (clean === 'services') return { page: 'services', id: 'all' };
  if (clean.startsWith('services/')) {
    const catSlug = clean.slice('services/'.length);
    const validCat = serviceCategories.find((c) => c.id === catSlug);
    return validCat ? { page: 'services', id: catSlug } : { page: 'not-found', id: clean };
  }

  if (clean.startsWith('service/')) {
    const rawSlug = clean.slice('service/'.length);
    const resolved = legacyServiceSlugMap[rawSlug] || rawSlug;
    const validService = servicesData.find((s) => s.id === resolved);
    return validService ? { page: 'service-detail', id: resolved } : { page: 'not-found', id: clean };
  }

  if (clean === 'portfolio' || clean === 'projects') {
    return { page: 'portfolio', id: null };
  }

  if (clean.startsWith('project/')) {
    const rawProj = clean.slice('project/'.length);
    const resolvedProj = legacyProjectSlugMap[rawProj] || rawProj;
    const validProj = projectsData.find((p) => p.id === resolvedProj);
    return validProj ? { page: 'project-detail', id: resolvedProj } : { page: 'not-found', id: clean };
  }

  if (['ongoing-management', 'how-we-partner', 'engagement', 'pricing'].includes(clean)) {
    return { page: 'ongoing-management', id: null };
  }

  if (clean === 'blog') return { page: 'blog', id: null };
  if (clean.startsWith('blog/')) {
    const slug = clean.slice('blog/'.length);
    const validPost = blogPosts.find((p) => p.slug === slug);
    return validPost ? { page: 'blog-post', id: slug } : { page: 'not-found', id: clean };
  }

  if (['about', 'contact', 'privacy', 'cookies', 'terms'].includes(clean)) {
    return { page: clean, id: null };
  }

  return { page: 'not-found', id: clean };
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(() => parsePath(window.location.pathname));
  const [servicesCategory, setServicesCategory] = useState(() => {
    const initial = parsePath(window.location.pathname);
    return initial.page === 'services' ? initial.id || 'all' : 'all';
  });
  const [selectedModalProject, setSelectedModalProject] = useState(null);
  const [prefilledScope, setPrefilledScope] = useState(null);
  const [showCookieBanner, setShowCookieBanner] = useState(() => {
    try {
      return !window.localStorage.getItem(CONSENT_KEY);
    } catch {
      return false;
    }
  });

  const handleCookieChoice = (choice) => {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage write errors
    }
    setShowCookieBanner(false);
  };

  // Clean URL & browser history sync
  useEffect(() => {
    const handleLocation = () => {
      let path = window.location.pathname;
      if (path === '/' && window.location.hash) {
        const hashTarget = window.location.hash.replace('#', '');
        if (['services', 'portfolio', 'about', 'contact', 'blog', 'ongoing-management'].includes(hashTarget)) {
          window.history.replaceState(null, '', `/${hashTarget}`);
          path = `/${hashTarget}`;
        }
      }
      const next = parsePath(path);
      if (next.page === 'services') {
        setServicesCategory(next.id || 'all');
      }
      setCurrentRoute(next);
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  // Update document SEO title, description, canonical, OG tags & JSON-LD schema per route
  useEffect(() => {
    const { page, id } = currentRoute;

    if (page === 'home') {
      applySeoMeta({
        title: 'BuildOpsTech | Digital Technology, Software, AI & Growth Partner',
        description:
          'From websites and software development to AI automation, digital marketing and ongoing technology management — BuildOpsTech helps businesses build, grow, and scale digitally.',
        path: '/',
        jsonLd: [
          {
            '@type': 'FAQPage',
            mainEntity: homeFaqs.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ],
      });
      return;
    }

    if (page === 'services') {
      const cat = id && id !== 'all' ? serviceCategories.find((c) => c.id === id) : null;
      const path = cat ? `/services/${cat.id}` : '/services';
      applySeoMeta({
        title: cat ? `${cat.name} Services` : 'All Services — Web, Mobile, Design, SEO, AI & Ongoing Care',
        description: cat
          ? `${cat.name}: ${cat.description}`
          : 'Explore all seven BuildOpsTech service categories across web software, mobile apps, UI/UX design, SEO, digital marketing, AI automation, infrastructure, and ongoing management.',
        path,
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            ...(cat ? [{ name: cat.name, path: `/services/${cat.id}` }] : []),
          ]),
        ],
      });
      return;
    }

    if (page === 'service-detail') {
      const srv = servicesData.find((s) => s.id === id) || servicesData[0];
      const path = `/service/${srv.id}`;
      applySeoMeta({
        title: srv.seoTitle || srv.title,
        description: srv.seoDescription || srv.shortDesc,
        path,
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: srv.title, path },
          ]),
          {
            '@type': 'Service',
            name: srv.title,
            serviceType: srv.categoryLabel,
            description: srv.overview,
            provider: { '@id': 'https://buildopstech.com/#organization' },
            url: buildCanonicalUrl(path),
          },
        ],
      });
      return;
    }

    if (page === 'portfolio') {
      applySeoMeta({
        title: 'Portfolio & Concept Blueprints',
        description:
          'Explore BuildOpsTech internal reference blueprints illustrating web engineering, AI automation workflows, SEO architecture, and managed hosting.',
        path: '/portfolio',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ],
      });
      return;
    }

    if (page === 'project-detail') {
      const proj = projectsData.find((p) => p.id === id) || projectsData[0];
      const path = `/project/${proj.id}`;
      applySeoMeta({
        title: `${proj.title} (Concept Blueprint)`,
        description: proj.summary,
        path,
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
            { name: proj.title, path },
          ]),
        ],
      });
      return;
    }

    if (page === 'ongoing-management') {
      applySeoMeta({
        title: 'Ongoing Digital Management & Technology Partnerships',
        description:
          'Hire BuildOpsTech continuously for website management, application maintenance, technical support, SEO, digital marketing, security, and dedicated partnership.',
        path: '/ongoing-management',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Ongoing Digital Management', path: '/ongoing-management' },
          ]),
        ],
      });
      return;
    }

    if (page === 'blog') {
      applySeoMeta({
        title: 'Blog & Insights — Web Engineering, SEO, AI Automation & Maintenance',
        description:
          'Practical articles and operational guides from BuildOpsTech on choosing website architecture, technical SEO, AI workflow automation, and ongoing maintenance.',
        path: '/blog',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ],
      });
      return;
    }

    if (page === 'blog-post') {
      const post = blogPosts.find((p) => p.slug === id) || blogPosts[0];
      const path = `/blog/${post.slug}`;
      applySeoMeta({
        title: post.title,
        description: post.excerpt,
        path,
        type: 'article',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path },
          ]),
          {
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: {
              '@type': 'Organization',
              name: post.author,
              url: 'https://buildopstech.com/',
            },
            publisher: { '@id': 'https://buildopstech.com/#organization' },
            mainEntityOfPage: buildCanonicalUrl(path),
          },
        ],
      });
      return;
    }

    if (page === 'about') {
      applySeoMeta({
        title: 'About BuildOpsTech — International Technology & Digital Growth Partner',
        description:
          'Learn how BuildOpsTech unites web & mobile development, UI/UX design, digital marketing, AI automation, and ongoing management under one accountable team.',
        path: '/about',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ],
      });
      return;
    }

    if (page === 'contact') {
      applySeoMeta({
        title: 'Contact & Consultation Request',
        description:
          'Start a project or request Ongoing Digital Management with BuildOpsTech. Choose a single service, multiple services, or continuous technology partnership.',
        path: '/contact',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ],
      });
      return;
    }

    if (page === 'privacy' || page === 'cookies' || page === 'terms') {
      const titles = {
        privacy: 'Privacy Policy',
        cookies: 'Cookie & Storage Policy',
        terms: 'Terms of Use',
      };
      applySeoMeta({
        title: titles[page],
        description: `BuildOpsTech ${titles[page]} explaining data handling, form delivery, and browser storage transparently.`,
        path: `/${page}`,
      });
      return;
    }

    applySeoMeta({
      title: 'Page Not Found (404)',
      description: 'The requested page could not be found on BuildOpsTech.',
      path: `/${id || ''}`,
      noindex: true,
    });
  }, [currentRoute]);

  const navigateTo = (page, targetOrId = null) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'service-detail') {
      const resolved = legacyServiceSlugMap[targetOrId] || targetOrId;
      window.history.pushState(null, '', `/service/${resolved}`);
      setCurrentRoute({ page: 'service-detail', id: resolved });
    } else if (page === 'project-detail') {
      const resolved = legacyProjectSlugMap[targetOrId] || targetOrId;
      window.history.pushState(null, '', `/project/${resolved}`);
      setCurrentRoute({ page: 'project-detail', id: resolved });
    } else if (page === 'blog-post') {
      window.history.pushState(null, '', `/blog/${targetOrId}`);
      setCurrentRoute({ page: 'blog-post', id: targetOrId });
    } else if (page === 'services') {
      const cat = targetOrId || 'all';
      setServicesCategory(cat);
      window.history.pushState(null, '', cat === 'all' ? '/services' : `/services/${cat}`);
      setCurrentRoute({ page: 'services', id: cat });
    } else if (page === 'home' && targetOrId) {
      if (currentRoute.page !== 'home') {
        window.history.pushState(null, '', '/');
        setCurrentRoute({ page: 'home', id: null });
        setTimeout(() => {
          const el = document.querySelector(targetOrId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.querySelector(targetOrId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const normalizedPage =
        page === 'pricing' || page === 'engagement' ? 'ongoing-management' :
        page === 'projects' ? 'portfolio' : page;
      const newUrl = normalizedPage === 'home' ? '/' : `/${normalizedPage}`;
      window.history.pushState(null, '', newUrl);
      setCurrentRoute({ page: normalizedPage, id: null });
    }
  };

  const handleOpenContact = () => navigateTo('contact');

  const handleOpenContactWithScope = (scope) => {
    setPrefilledScope(scope);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col font-sans selection:bg-[#FF5E2B] selection:text-white">
      <Navbar currentPage={currentRoute.page} onNavigate={navigateTo} />

      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="pt-36 pb-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
              Loading page...
            </div>
          }
        >
          {currentRoute.page === 'home' && (
            <HomePage
              onOpenContact={handleOpenContact}
              onSelectProject={(proj) => setSelectedModalProject(proj)}
              onNavigateService={(id) => navigateTo('service-detail', id)}
              onNavigateProject={(id) => navigateTo('project-detail', id)}
              onNavigate={navigateTo}
            />
          )}

          {currentRoute.page === 'services' && (
            <ServicesPage
              initialCategory={servicesCategory}
              onNavigate={navigateTo}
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

          {currentRoute.page === 'portfolio' && (
            <ProjectsPage
              onNavigateProject={(id) => navigateTo('project-detail', id)}
              onSelectProject={(proj) => setSelectedModalProject(proj)}
              onOpenContact={handleOpenContact}
            />
          )}

          {currentRoute.page === 'project-detail' && (
            <ProjectDetailPage
              projectId={currentRoute.id}
              onBack={() => navigateTo('portfolio')}
              onOpenContact={handleOpenContact}
              onOpenContactWithScope={handleOpenContactWithScope}
              onNavigateService={(id) => navigateTo('service-detail', id)}
            />
          )}

          {currentRoute.page === 'ongoing-management' && (
            <PricingPage
              onOpenContact={handleOpenContact}
              onOpenContactWithScope={handleOpenContactWithScope}
            />
          )}

          {currentRoute.page === 'blog' && (
            <BlogPage
              onNavigateBlog={(slug) => navigateTo('blog-post', slug)}
              onOpenContact={handleOpenContact}
            />
          )}

          {currentRoute.page === 'blog-post' && (
            <BlogPostPage
              slug={currentRoute.id}
              onBack={(target) => navigateTo(target === 'home' ? 'home' : 'blog')}
              onNavigateBlog={(slug) => navigateTo('blog-post', slug)}
              onNavigateService={(id) => navigateTo('service-detail', id)}
              onOpenContact={handleOpenContact}
            />
          )}

          {currentRoute.page === 'about' && (
            <AboutPage onOpenContact={handleOpenContact} onNavigate={navigateTo} />
          )}

          {currentRoute.page === 'contact' && (
            <ContactPage prefilledScope={prefilledScope} />
          )}

          {(currentRoute.page === 'privacy' ||
            currentRoute.page === 'cookies' ||
            currentRoute.page === 'terms') && (
            <LegalPage type={currentRoute.page} onNavigate={navigateTo} />
          )}

          {currentRoute.page === 'not-found' && (
            <NotFoundPage onNavigate={navigateTo} />
          )}
        </Suspense>
      </main>

      <Footer onNavigate={navigateTo} />

      {selectedModalProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedModalProject}
            onClose={() => setSelectedModalProject(null)}
            onEngage={() => {
              setSelectedModalProject(null);
              handleOpenContactWithScope({ projectType: selectedModalProject.title });
            }}
          />
        </Suspense>
      )}

      <CookieBanner
        visible={showCookieBanner}
        onChoice={handleCookieChoice}
        onNavigate={navigateTo}
      />
      {!showCookieBanner && <ChatbotWidget onOpenContact={handleOpenContact} />}
    </div>
  );
}
