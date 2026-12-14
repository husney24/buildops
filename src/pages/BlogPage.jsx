import React, { useState, useMemo } from 'react';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { blogPosts } from '../data/blogData';

export default function BlogPage({ onNavigateBlog, onOpenContact }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handlePostLink = (e, slug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateBlog) onNavigateBlog(slug);
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-8 mb-10">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            Blog &amp; Insights
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Practical Guides on Engineering, SEO, Automation &amp; Digital Management
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Actionable technical and commercial guidance from BuildOpsTech—written plainly to help leadership teams make sound technology decisions.
          </p>

          {/* Category Filter & Search */}
          <div className="mt-8 pt-4 border-t border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`pb-2 border-b-2 transition-colors font-medium ${
                    selectedCategory === cat
                      ? 'border-[#FF5E2B] text-white font-semibold'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by topic or keyword..."
                className="w-full bg-[#0A0D15] border border-white/15 focus:border-[#FF5E2B] rounded-[6px] pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="p-10 rounded-[8px] bg-[#0A0D15] border border-white/10 text-center space-y-3 mb-16">
            <p className="text-sm text-slate-300">No articles match "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs text-white font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => handlePostLink(e, post.slug)}
                    className="block relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/10"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      width={1200}
                      height={670}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                  </a>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#FF7A00]">{post.category}</span>
                      <span className="text-slate-400 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-white font-heading tracking-tight leading-snug">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => handlePostLink(e, post.slug)}
                        className="group-hover:text-[#FF7A00] transition-colors"
                      >
                        {post.title}
                      </a>
                    </h2>

                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400">{post.updatedAt}</span>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => handlePostLink(e, post.slug)}
                    className="font-semibold text-white hover:text-[#FF7A00] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CTA Banner */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Want Advice Applied Directly to Your Website or Operations?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
              Request a consultation with BuildOpsTech to review your website speed, SEO, automation workflows, or ongoing management options.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              if (onOpenContact) onOpenContact();
            }}
            className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide shrink-0 transition-colors inline-flex items-center gap-2"
          >
            <span>Request a Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
