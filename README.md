# BUILDOPS TECH // Growth, Technology & Operations Partner

> Website & platform codebase for [buildopstech.com](https://buildopstech.com).
> Built with **React + Vite**, **Tailwind CSS**, **Lucide Icons**, and an authenticated PHP SMTP enquiry handler.

---

### Positioning & Core Capabilities
BuildOps Tech partners with growing organizations to build, improve, automate, manage, maintain, and scale their operations across four clear categories:

1. **Build & Infrastructure**
   - Web Platforms & Applications
   - Mobile Application Development
   - Managed Cloud & Hosting
2. **Growth, Marketing & Brand**
   - Digital Marketing & Lead Funnels
   - Search Engine Optimization (SEO)
   - Branding & Visual Identity
3. **Automation, Management & Advisory**
   - AI & Workflow Automation
   - Business & Operations Management
   - Technology & Growth Consulting
4. **Maintenance, Support & Security**
   - Proactive Maintenance & Optimization
   - Dedicated Ongoing Support
   - Security & Data Protection

---

### Key Platform Features
- **Four-Pillar Service Architecture**: Clear categories linking directly to 12 dedicated individual service pages.
- **Consultation-Driven Enquiries**: Business-needs enquiry form ([`ContactSection.jsx`](src/components/ContactSection.jsx)) connected to [`public/api/contact.php`](public/api/contact.php) using authenticated TLS SMTP delivery (`Reply-To`, RFC `Message-ID`, honeypot filtering).
- **Solution Blueprints**: Architectural showcases detailing business bottlenecks, solutions, and long-term outcomes.
- **Consultation & Needs Planner**: Interactive scope selector that pre-fills consultation briefs cleanly.

---

### Quick Start

```bash
npm install
npm run dev
npm run build
```

> Copy `public/api/mail-config.example.php` to `public/api/mail-config.php` and configure your mailbox credentials before deploying `dist/`. (`public/api/mail-config.php` is excluded via `.gitignore`.)
