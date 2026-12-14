import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Clock, Calendar } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import { servicesData } from '../data/siteData';

export default function BlogPostPage({
  slug,
  onBack,
  onNavigateBlog,
  onNavigateService,
  onOpenContact,
}) {
  const post = blogPosts.find((p) => p.slug === slug) || blogPosts[0];
  const [copiedUrl, setCopiedUrl] = useState(false);

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const relatedService = servicesData.find((s) => s.id === post.relatedServiceId);

  const handleBack = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onBack) onBack();
  };

  const handlePostNav = (e, targetSlug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateBlog) onNavigateBlog(targetSlug);
  };

  const handleServiceNav = (e, srvId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateService) onNavigateService(srvId);
  };

  const shareUrl = `https://buildopstech.com/blog/${post.slug}`;

  const handleCopyShareLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-10 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <a href="/" onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); onBack && onBack('home'); } }} className="hover:text-white">
              Home
            </a>
            <span>/</span>
            <a href="/blog" onClick={handleBack} className="hover:text-[#FF7A00] text-slate-300 font-medium inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Blog</span>
            </a>
            <span>/</span>
            <span className="text-slate-300 truncate max-w-[260px] sm:max-w-md">{post.category}</span>
          </div>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="px-3 py-1.5 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-200 inline-flex items-center gap-1.5 transition-colors"
          >
            {copiedUrl ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy Share Link</span>
              </>
            )}
          </button>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Body */}
          <article className="lg:col-span-8 space-y-8">
            <header className="space-y-4">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                {post.category}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-white font-heading tracking-tight leading-[1.15]">
                {post.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-400 border-y border-white/10 py-3">
                <span>
                  By <strong className="text-slate-200">{post.author}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Published: {post.publishedAt}</span>
                </span>
                <span>Updated: {post.updatedAt}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{post.readTime}</span>
                </span>
              </div>
            </header>

            <div className="rounded-[8px] overflow-hidden border border-white/10 bg-slate-900 aspect-video">
              <img
                src={post.image}
                alt={post.title}
                width={1200}
                height={670}
                decoding="async"
                className="w-full h-full object-cover opacity-85"
              />
            </div>

            <div className="space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-heading tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, i) => (
                    <p key={i} className="text-sm sm:text-[15px] text-slate-300 leading-[1.75] font-normal">
                      {para}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Tags & Social Share Strip */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-400 font-semibold">Topics:</span>
                {post.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-[4px] bg-white/[0.04] border border-white/10 text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-[#FF7A00] transition-colors font-medium"
                >
                  Share on LinkedIn
                </a>
                <span className="text-slate-600">·</span>
                <a
                  href={`https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-[#FF7A00] transition-colors font-medium"
                >
                  Share on X
                </a>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {relatedService && (
              <div className="rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 space-y-4">
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                  Related Service
                </div>
                <h2 className="text-lg font-bold text-white font-heading">
                  {relatedService.title}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {relatedService.shortDesc}
                </p>
                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href={`/service/${relatedService.id}`}
                    onClick={(e) => handleServiceNav(e, relatedService.id)}
                    className="w-full py-2.5 px-4 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-semibold text-xs text-center transition-colors"
                  >
                    Explore Service Details
                  </a>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="w-full py-2.5 px-4 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs transition-colors"
                  >
                    Request a Consultation
                  </button>
                </div>
              </div>
            )}

            <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-6 space-y-4">
              <div className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2.5">
                More Articles
              </div>
              <div className="divide-y divide-white/[0.06]">
                {relatedPosts.map((rel) => (
                  <a
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => handlePostNav(e, rel.slug)}
                    className="block py-3 group"
                  >
                    <div className="text-[11px] font-semibold text-[#FF7A00] mb-0.5">
                      {rel.category}
                    </div>
                    <div className="text-xs font-semibold text-slate-200 group-hover:text-white leading-snug">
                      {rel.title}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
