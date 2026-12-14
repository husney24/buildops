import React from 'react';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import ArchitectureVisualizer from '../components/ArchitectureVisualizer';
import ProjectsShowcase from '../components/ProjectsShowcase';
import ExecutionProtocol from '../components/ExecutionProtocol';
import GlobalPresence from '../components/GlobalPresence';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';

export default function HomePage({ 
  onOpenContact, 
  onSelectProject, 
  onNavigateService, 
  onNavigateProject 
}) {
  return (
    <>
      {/* Hero Section */}
      <Hero 
        onOpenContact={onOpenContact}
      />

      {/* Services with Authentic Real-World Visuals */}
      <ServicesSection 
        onOpenContact={onOpenContact}
        onNavigateService={onNavigateService}
      />

      {/* Interactive Architecture Blueprint Visualizer */}
      <ArchitectureVisualizer 
        onOpenContact={onOpenContact}
      />

      {/* Production Case Studies with Real Hardware & UI Visuals */}
      <ProjectsShowcase 
        onSelectProject={onSelectProject}
        onNavigateProject={onNavigateProject}
      />

      {/* 4-Stage Execution Protocol */}
      <ExecutionProtocol />

      {/* Engineering Pods */}
      <GlobalPresence />

      {/* Client Reviews & Testimonials */}
      <TestimonialsSection />

      {/* Direct Contact Form */}
      <ContactSection />
    </>
  );
}