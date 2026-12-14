# BuildOpsTech — Digital Technology, Software, AI & Growth Partner

Production platform repository for [https://buildopstech.com/](https://buildopstech.com/).
Built with **React + Vite**, **Tailwind CSS**, **Lucide Icons**, **Hostinger Apache `.htaccess`**, and an authenticated TLS SMTP PHP inquiry handler.

---

### Core Service Architecture (Categories A–G)
- **A. Web & Software Development** (Business sites, corporate portals, web apps, e-commerce, SaaS, custom software, redesigns, APIs)
- **B. Mobile Application Development** (Android, iOS, Cross-Platform, React Native, Mobile UI/UX, App Maintenance)
- **C. UI/UX, Branding & Creative** (UI/UX, web/mobile/dashboard design, brand identity, logo design, design systems)
- **D. Digital Marketing & Growth** (SEO, technical & local SEO, content strategy, social management, ads, CRO, analytics)
- **E. AI & Business Automation** (AI integrations, chatbots, workflow & CRM automation, AI tools, third-party APIs)
- **F. Infrastructure & Technology Management** (Cloud deployment, hosting, server config, website security, databases, backups, speed)
- **G. Ongoing Digital Management** (Website/app management, technical support, SEO/marketing care, security updates, continuous improvements)

---

### Key Platform Features
- **Technical SEO & Structured Data**: Route-level titles, canonical URLs (`https://buildopstech.com/`), Open Graph / Twitter metadata, XML sitemap generator (`scripts/generate-sitemap.mjs`), `robots.txt`, and dynamic JSON-LD (`Organization`, `WebSite`, `Service`, `BreadcrumbList`, `Article`, `FAQPage`).
- **Editorial Blog & Concept Blueprints**: Resource hub (`/blog`) and transparently labeled concept blueprints (`/portfolio`).
- **Hardened Contact Handler (`public/api/contact.php`)**: Origin validation, file-backed IP rate limiting (`429`), honeypot trap, field validation, TLS SMTP delivery to `founders@buildopstech.com`, and private credentials via `public/api/mail-config.php` (gitignored).
- **Hostinger Production Config (`public/.htaccess`)**: HTTPS + non-www 301 canonical enforcement, HTTP security headers, static asset caching, and SPA fallback routing.

---

### Build & Deployment (Hostinger)

```bash
npm install
npm run build
```

1. Ensure `public/api/mail-config.php` exists with your live Hostinger SMTP mailbox password (copied from `public/api/mail-config.example.php`).
2. Upload the contents of `dist/` (including `.htaccess`, `sitemap.xml`, `robots.txt`, `og-image.jpg`, `assets/`, `images/`, and `api/`) to your Hostinger `public_html/` directory without overwriting existing backups until verified.
