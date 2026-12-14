import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ASSETS, BLOG_POSTS, BLOG_TAGS, BlogPostItem } from '../data/storeData';
import { ProductVisual } from './ProductVisual';
import { StateSelectorBar } from './SharedSections';

interface BlogPageProps {
  selectedState: string;
  onOpenStateModal: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ selectedState, onOpenStateModal }) => {
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);

  const tagScrollRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredPosts = useMemo(() => {
    if (selectedTag === 'ALL') return BLOG_POSTS;
    const matched = BLOG_POSTS.filter((p) => p.tag === selectedTag);
    return matched.length > 0 ? matched : BLOG_POSTS;
  }, [selectedTag]);

  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage));
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.blog-card');
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [selectedTag, currentPage]);

  const scrollTags = (dir: 'left' | 'right') => {
    if (!tagScrollRef.current) return;
    tagScrollRef.current.scrollBy({ left: dir === 'left' ? -220 : 220, behavior: 'smooth' });
  };

  return (
    <div className="pt-[64px] bg-[#FBF7EE] min-h-screen text-[#141814]">
      {/* BLOG HERO BANNER */}
      <section className="relative h-[300px] sm:h-[360px] overflow-hidden bg-[#1D2D21]">
        <img
          src={ASSETS.blogHero}
          alt="Smiling woman enjoying botanical wellness outdoors"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-transparent" />
        <div className="relative z-10 max-w-[1260px] mx-auto h-full px-5 sm:px-10 flex flex-col justify-center">
          <h1 className="text-[34px] sm:text-[48px] font-bold text-white leading-[1.06] tracking-[-0.02em] max-w-lg [text-wrap:balance]">
            Discover, Learn,
            <br />
            Laugh, Thrive
            <br />
            With Us
          </h1>
          <p className="mt-4 text-xs sm:text-sm font-semibold tracking-[0.04em] uppercase text-white/95 max-w-md">
            FRESH INSIGHTS, SIMPLE WELLNESS HACKS, AND UPLIFTING INSPIRATION.
          </p>
        </div>
      </section>

      {/* HORIZONTAL TAG BAR */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 pb-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTags('left')}
            aria-label="Scroll tags left"
            className="w-7 h-7 rounded-full bg-[#9FE800] text-[#0B1F14] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#8FD100]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={tagScrollRef}
            className="flex-1 flex items-center gap-5 overflow-x-auto no-scrollbar py-1"
          >
            {BLOG_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag(tag);
                  setCurrentPage(1);
                }}
                className={`text-[11px] font-bold tracking-[0.05em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedTag === tag
                    ? 'text-[#141814] underline underline-offset-4'
                    : 'text-[#6A6E6A] hover:text-[#141814]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTags('right')}
            aria-label="Scroll tags right"
            className="w-7 h-7 rounded-full bg-[#9FE800] text-[#0B1F14] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#8FD100]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* BLOG ARTICLE GRID */}
        <div ref={gridRef} className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {paginatedPosts.map((post) => (
            <article key={post.id} className="blog-card group flex flex-col justify-between">
              <div>
                <div
                  onClick={() => setActivePost(post)}
                  className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-white border border-[#E7E0D0] shadow-xs cursor-pointer"
                >
                  <ProductVisual visualKey={post.visualKey} alt={post.title} />
                </div>

                <div className="mt-3 text-[10px] font-semibold tracking-[0.06em] uppercase text-[#666A66]">
                  {post.readTime}
                </div>

                <h2
                  onClick={() => setActivePost(post)}
                  className="mt-1.5 text-[16px] font-bold text-[#141814] leading-snug line-clamp-2 group-hover:text-[#177E49] transition-colors cursor-pointer"
                >
                  {post.title}
                </h2>

                <p className="mt-2 text-xs text-[#4E534E] line-clamp-1">{post.excerpt}</p>
              </div>

              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="text-xs font-bold text-[#141814] underline underline-offset-4 hover:text-[#177E49] cursor-pointer"
                >
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* PAGINATION BAR */}
        <div className="mt-12 flex items-center justify-center gap-5 text-xs font-medium text-[#4E534E]">
          {Array.from({ length: totalPages }).map((_, idx) => {
            const num = idx + 1;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`px-1 pb-0.5 cursor-pointer tabular-nums ${
                  currentPage === num
                    ? 'font-bold text-[#141814] border-b border-[#141814]'
                    : 'hover:text-[#141814]'
                }`}
              >
                {num}
              </button>
            );
          })}
          <button
            type="button"
            aria-label="Next blog page"
            onClick={() => setCurrentPage((p) => (p < totalPages ? p + 1 : 1))}
            className="hover:text-[#141814] cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      <StateSelectorBar selectedState={selectedState} onOpenStateModal={onOpenStateModal} />

      {/* ARTICLE READER MODAL */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div onClick={() => setActivePost(null)} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative z-10 w-full max-w-xl bg-[#FBF7EE] rounded-2xl shadow-2xl border border-[#E2DAC7] overflow-hidden max-h-[85vh] flex flex-col">
            <div className="h-48 w-full relative shrink-0 bg-white">
              <ProductVisual visualKey={activePost.visualKey} alt={activePost.title} />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#141814] flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-3">
              <div className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#177E49]">
                {activePost.tag} · {activePost.readTime}
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#141814] leading-snug">
                {activePost.title}
              </h3>
              <div className="space-y-3 text-sm text-[#373C37] leading-relaxed pt-2">
                {activePost.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
