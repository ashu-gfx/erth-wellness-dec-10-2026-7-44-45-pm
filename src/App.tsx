import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  Flower2,
  MapPin,
  Moon,
  Pill,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Truck,
  Waves,
  Zap,
} from 'lucide-react';
import {
  ASSETS,
  CATEGORIES,
  GENERAL_FAQS,
  PageRoute,
  PRODUCTS,
  SHIPPING_FAQS,
  SolutionTab,
  TESTIMONIALS,
} from './data/storeData';
import { Navbar } from './components/Navbar';
import { CategoryVisual } from './components/ProductVisual';
import { AddToCartPayload, ProductCard } from './components/ProductCard';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import {
  AccountModal,
  SampleBundlesModal,
  SearchModal,
  StateSelectorModal,
  SubscriptionDetailModal,
} from './components/StoreModals';
import { CollectionPage } from './components/CollectionPage';
import { BlogPage } from './components/BlogPage';
import {
  FaqBlock,
  FooterSection,
  StateSelectorBar,
  TrustworthySection,
} from './components/SharedSections';

gsap.registerPlugin(ScrollTrigger);

const SOLUTION_TABS: SolutionTab[] = ['ENERGY & FOCUS', 'PAIN RELIEF', 'RECREATION', 'PETS'];

const EFFECTS_LIST = [
  { name: 'Sleep', icon: Moon, targetTab: 'PAIN RELIEF' as SolutionTab },
  { name: 'Stress', icon: Sparkles, targetTab: 'PAIN RELIEF' as SolutionTab },
  { name: 'Relief', icon: Flower2, targetTab: 'PAIN RELIEF' as SolutionTab },
  { name: 'Pain', icon: Target, targetTab: 'PAIN RELIEF' as SolutionTab },
  { name: 'Focus', icon: Zap, targetTab: 'ENERGY & FOCUS' as SolutionTab },
  { name: 'Chill', icon: Waves, targetTab: 'RECREATION' as SolutionTab },
];

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const productsGridRef = useRef<HTMLDivElement>(null);
  const pageWrapRef = useRef<HTMLDivElement>(null);

  const [currentRoute, setCurrentRoute] = useState<PageRoute>({ view: 'home' });
  const [activeTab, setActiveTab] = useState<SolutionTab>('ENERGY & FOCUS');
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [subInfoOpen, setSubInfoOpen] = useState(false);
  const [bundlesOpen, setBundlesOpen] = useState(false);
  const [stateModalOpen, setStateModalOpen] = useState(false);
  const [selectedState, setSelectedState] = useState('N/A');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Smooth GSAP transition on route change
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageWrapRef.current) return;
    gsap.fromTo(
      pageWrapRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [currentRoute]);

  // GSAP Home Scroll & Entrance Animations
  useEffect(() => {
    if (currentRoute.view !== 'home') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-bg-img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.press-logo', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.press-strip',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.category-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#categories-section',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.value-badge-item', {
        y: 20,
        opacity: 0,
        scale: 0.94,
        duration: 0.55,
        stagger: 0.07,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.value-bar-section',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.testimonial-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#testimonials-section',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.trust-pillar', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#trust-section',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.effect-card', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#effects-section',
          start: 'top 85%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [currentRoute.view]);

  // Animate product grid smoothly whenever activeTab or selectedEffect changes
  useEffect(() => {
    if (currentRoute.view !== 'home') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !productsGridRef.current) return;

    const cards = productsGridRef.current.querySelectorAll('.product-card');
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeTab, selectedEffect, currentRoute.view]);

  const displayedProducts = useMemo(() => {
    if (selectedEffect) {
      const matched = PRODUCTS.filter((p) => p.effects.includes(selectedEffect));
      return matched.slice(0, 4);
    }
    return PRODUCTS.filter((p) => p.categoryTab === activeTab);
  }, [activeTab, selectedEffect]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = ({ product, purchaseType, frequency, unitPrice }: AddToCartPayload) => {
    const key = `${product.id}-${purchaseType}-${frequency}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, product, purchaseType, frequency, unitPrice, quantity: 1 }];
    });
    showToast(`Added ${product.name.split('–')[0].trim()} to bag`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCategoryCardRoute = (catId: string, fallbackTab: SolutionTab) => {
    if (catId === 'sleep-gummies') {
      setCurrentRoute({ view: 'sleep-recovery' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (catId === 'road-trip') {
      setCurrentRoute({ view: 'mushroom-gummies' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (catId === 'pets') {
      setCurrentRoute({ view: 'collection', title: 'Daily Pet Co.', filterBrand: 'DAILY PET CO.' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (catId === 'energy-hydration') {
      setCurrentRoute({ view: 'collection', title: 'Energy + Hydration', filterBrand: 'DĀLY' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSelectedEffect(null);
    setActiveTab(fallbackTab);
    const el = document.getElementById('solutions-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEffectClick = (effectName: string, fallbackTab: SolutionTab) => {
    if (effectName === 'Sleep') {
      setCurrentRoute({ view: 'sleep-recovery' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (effectName === 'Pain') {
      setCurrentRoute({ view: 'topicals' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSelectedEffect(effectName);
    setActiveTab(fallbackTab);
    const el = document.getElementById('solutions-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalTestimonialPages = Math.ceil(TESTIMONIALS.length / 3);
  const visibleTestimonials = TESTIMONIALS.slice(
    testimonialPage * 3,
    testimonialPage * 3 + 3
  );

  return (
    <div
      id="top"
      ref={rootRef}
      className="min-h-screen bg-white text-[#141814] selection:bg-[#9FE800] selection:text-[#0B1F14]"
    >
      {/* Fixed Header with Mega Menus */}
      <Navbar
        currentRoute={currentRoute}
        cartCount={totalCartCount}
        onNavigate={setCurrentRoute}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenStateSelector={() => setStateModalOpen(true)}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#0B1F14] text-white text-xs font-semibold shadow-xl border border-[#9FE800]/40 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#9FE800]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* VIEW ROUTER */}
      <div ref={pageWrapRef}>
        {currentRoute.view === 'home' ? (
          <main>
            {/* 1. HERO SECTION */}
            <section className="hero-section relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#0E2417]">
              <div className="absolute inset-0 overflow-hidden">
                {!heroImgFailed ? (
                  <img
                    src={ASSETS.hero}
                    alt="Hands holding Erth Wellness strawberry recover gummies and pouch in sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="hero-bg-img w-full h-[112%] -top-[6%] relative object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#193B26] via-[#0F2417] to-[#2E1014]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#07150D]/80 via-[#07150D]/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35" />
              </div>

              <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-14">
                <div className="max-w-xl">
                  <div className="hero-anim flex items-center gap-2.5 text-white/95 mb-4">
                    <div className="flex items-center gap-0.5 text-[#C5F82A]">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-medium tracking-tight">
                      Rated 4.9/5, by 350,000+ Satisfied Customers
                    </span>
                  </div>

                  <h1 className="hero-anim text-[40px] sm:text-[54px] lg:text-[62px] font-bold text-white leading-[1.03] tracking-[-0.025em] [text-wrap:balance]">
                    Bad Days Simply
                    <br />
                    Don&apos;t Stand a
                    <br />
                    Chance.
                  </h1>

                  <p className="hero-anim mt-4 text-sm sm:text-base text-white/90 font-normal">
                    Solutions for better sleep, less stress, more energy.
                  </p>

                  <div className="hero-anim mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentRoute({ view: 'mushroom-gummies' });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#9FE800] hover:bg-[#B2F524] text-[#0B1F14] text-xs font-extrabold tracking-[0.06em] uppercase transition-all duration-200 shadow-lg hover:shadow-[#9FE800]/30 cursor-pointer group"
                    >
                      <span>SHOP BEST SELLERS</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>

                  <div className="hero-anim mt-10 flex items-center gap-7 text-white/90">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-6 h-6 stroke-[1.6] text-white/85" />
                      <span className="text-[11px] leading-tight font-medium">
                        Lab Tested
                        <br />
                        Quality
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-6 h-6 stroke-[1.6] text-white/85" />
                      <span className="text-[11px] leading-tight font-medium">
                        Fast, Discreet
                        <br />
                        Delivery
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. AS SEEN IN PRESS STRIP */}
            <section className="press-strip bg-[#FBF8F1] border-b border-[#EFE8D8] py-7">
              <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-6 sm:gap-10">
                <span className="press-logo text-[11px] font-bold tracking-[0.14em] uppercase text-[#2A302A]">
                  AS SEEN IN
                </span>

                <div className="flex-1 flex flex-wrap items-center justify-around gap-x-8 gap-y-4 text-[#252A25]">
                  <span className="press-logo font-serif italic text-xl sm:text-2xl text-[#6A8B3D] tracking-tight">
                    organic<span className="font-normal">spa</span>
                  </span>
                  <span className="press-logo font-serif font-extrabold text-2xl sm:text-[26px] text-[#2B4F81] tracking-tight">
                    Forbes
                  </span>
                  <span className="press-logo font-sans font-extrabold text-xl sm:text-2xl tracking-tight text-[#141814]">
                    healthline
                  </span>
                  <span className="press-logo font-serif font-extrabold text-2xl sm:text-[26px] tracking-tight text-[#141814]">
                    Herb
                  </span>
                  <span className="press-logo font-sans font-black italic text-xl sm:text-2xl tracking-tight text-[#5F01D1]">
                    YAHOO!
                  </span>
                </div>
              </div>
            </section>

            {/* 3. EXPLORE CATEGORIES TAILORED TO YOUR NEEDS */}
            <section id="categories-section" className="bg-white pt-16 pb-12 px-5 sm:px-8">
              <div className="max-w-[1160px] mx-auto">
                <h2 className="text-center text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#141814] mb-10 [text-wrap:balance]">
                  Explore Categories Tailored To Your Needs
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {CATEGORIES.slice(0, 4).map((cat) => (
                    <div
                      key={cat.id}
                      onClick={() => handleCategoryCardRoute(cat.id, cat.targetTab)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleCategoryCardRoute(cat.id, cat.targetTab);
                        }
                      }}
                      className="category-card group relative aspect-[1/1.08] rounded-2xl overflow-hidden shadow-md cursor-pointer card-lift"
                    >
                      <CategoryVisual type={cat.visualType} alt={cat.title} />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/65" />

                      <div className="absolute inset-x-0 top-5 px-4 text-center">
                        <h3 className="text-xl sm:text-[22px] font-bold text-white leading-tight drop-shadow">
                          {cat.title}
                        </h3>
                      </div>

                      <div className="absolute inset-x-0 bottom-5 px-4 flex justify-center">
                        <span className="px-5 py-2 rounded-full bg-[#9FE800] group-hover:bg-[#B4F726] text-[#0B1F14] text-[10.5px] font-extrabold tracking-[0.06em] uppercase shadow-md transition-colors whitespace-nowrap">
                          {cat.cta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[865px] mx-auto">
                  {CATEGORIES.slice(4).map((cat) => (
                    <div
                      key={cat.id}
                      onClick={() => handleCategoryCardRoute(cat.id, cat.targetTab)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleCategoryCardRoute(cat.id, cat.targetTab);
                        }
                      }}
                      className="category-card group relative aspect-[1/1.06] rounded-2xl overflow-hidden shadow-md cursor-pointer card-lift"
                    >
                      <CategoryVisual type={cat.visualType} alt={cat.title} />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/65" />

                      <div className="absolute inset-x-0 top-5 px-4 text-center">
                        <h3 className="text-xl sm:text-[22px] font-bold text-white leading-tight drop-shadow">
                          {cat.title}
                        </h3>
                      </div>

                      <div className="absolute inset-x-0 bottom-5 px-4 flex justify-center">
                        <span className="px-5 py-2 rounded-full bg-[#9FE800] group-hover:bg-[#B4F726] text-[#0B1F14] text-[10.5px] font-extrabold tracking-[0.06em] uppercase shadow-md transition-colors whitespace-nowrap">
                          {cat.cta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. 6-ICON VALUE PROPOSITION STRIP */}
            <section className="value-bar-section bg-white py-12 px-5 sm:px-8 border-b border-[#F0ECE1]">
              <div className="max-w-[1140px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-7 text-center">
                {[
                  { icon: BadgeCheck, label: 'TRUSTED\nTRANSPARENCY' },
                  { icon: Truck, label: 'FAST, DISCREET\nSHIPPING' },
                  { icon: FlaskConical, label: 'LAB TESTED\nQUALITY' },
                  { icon: Pill, label: 'POTENT\nFORMULATIONS' },
                  { icon: CalendarCheck, label: '30-DAY\nGUARANTEE' },
                  { icon: MapPin, label: 'MADE IN THE USA' },
                ].map((badge) => {
                  const IconComp = badge.icon;
                  return (
                    <div key={badge.label} className="value-badge-item flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-[#9FE800] text-[#0B1F14] flex items-center justify-center shadow-xs mb-3.5">
                        <IconComp className="w-8 h-8 stroke-[1.9]" />
                      </div>
                      <span className="text-[11px] font-bold tracking-[0.05em] uppercase text-[#181B18] whitespace-pre-line leading-[1.35]">
                        {badge.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 5. SOLUTIONS FOR EVERY PART OF YOUR DAY */}
            <section id="solutions-section" className="bg-[#FBF7EE] py-16 sm:py-20 px-5 sm:px-8">
              <div className="max-w-[1240px] mx-auto">
                <h2 className="text-center text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] text-[#141814] [text-wrap:balance]">
                  Solutions For Every Part Of Your Day
                </h2>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                  {SOLUTION_TABS.map((tab) => {
                    const isActive = !selectedEffect && activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          setSelectedEffect(null);
                          setActiveTab(tab);
                        }}
                        className={`text-[11.5px] font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer py-1 px-2 whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'text-[#141814] active-tab-oval'
                            : 'text-[#616561] hover:text-[#141814]'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {selectedEffect && (
                  <div className="mt-5 flex items-center justify-center gap-3 text-xs">
                    <span className="text-[#4E544E]">
                      Showing formulas tailored for{' '}
                      <strong className="text-[#0B1F14]">{selectedEffect}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedEffect(null)}
                      className="underline font-semibold text-[#3B5BFF] cursor-pointer"
                    >
                      Reset filter
                    </button>
                  </div>
                )}

                <div
                  ref={productsGridRef}
                  className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {displayedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      onOpenSubscriptionInfo={() => setSubInfoOpen(true)}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* 6. REAL PEOPLE, REAL RELIEF, PROVEN RESULTS */}
            <section id="testimonials-section" className="bg-white py-16 sm:py-20 px-5 sm:px-8">
              <div className="max-w-[1160px] mx-auto">
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="flex items-center gap-0.5 text-[#9FE800]">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#2C312C]">
                    Rated 4.9/5, by 350,000+ Satisfied Customers
                  </span>
                </div>

                <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#141814] mb-9">
                  Real People, Real Relief, Proven Results
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {visibleTestimonials.map((item) => (
                    <article
                      key={item.id}
                      className="testimonial-card bg-[#F7F3EA] rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[210px] border border-[#EFE9DA]"
                    >
                      <div>
                        <h3 className="text-[17px] font-bold text-[#141814] leading-snug">
                          {item.quoteTitle}
                        </h3>
                        <p className="mt-3 text-[13px] text-[#3F443F] leading-[1.6]">
                          {item.quoteBody}
                        </p>
                      </div>
                      <div className="mt-5 text-xs font-bold text-[#141814]">{item.author}</div>
                    </article>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalTestimonialPages }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Show testimonial page ${idx + 1}`}
                        onClick={() => setTestimonialPage(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                          testimonialPage === idx
                            ? 'bg-[#9FE800]'
                            : 'border border-[#A4A198] bg-transparent hover:border-[#141814]'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="Previous testimonials"
                      onClick={() =>
                        setTestimonialPage(
                          (prev) => (prev - 1 + totalTestimonialPages) % totalTestimonialPages
                        )
                      }
                      className="w-9 h-9 rounded-full border border-[#D4CFC2] text-[#2A2E2A] hover:border-[#141814] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonials"
                      onClick={() =>
                        setTestimonialPage((prev) => (prev + 1) % totalTestimonialPages)
                      }
                      className="w-9 h-9 rounded-full bg-[#9FE800] hover:bg-[#B2F524] text-[#0B1F14] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. TRUSTWORTHY PRODUCTS FOR YOUR WELLBEING */}
            <TrustworthySection oregonLabel={false} />

            {/* 8. SAMPLE SIZE BUNDLES BANNER */}
            <section className="bg-[#FBF7EE] border-b border-[#E8E1D0] py-7 px-5 text-center">
              <button
                type="button"
                onClick={() => {
                  setCurrentRoute({ view: 'sample-sizes' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xl sm:text-[26px] font-bold tracking-[-0.015em] text-[#141814] hover:text-[#234B32] transition-colors cursor-pointer"
              >
                Cant Decide? Try One Of Our Sample Size Bundles...
              </button>
            </section>

            {/* 9. SHOP BY EFFECT */}
            <section
              id="effects-section"
              className="bg-[#FBF7EE] py-14 sm:py-16 px-5 sm:px-8 border-b border-[#EFE9D8]"
            >
              <div className="max-w-[1040px] mx-auto">
                <h2 className="text-center text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#141814] mb-9">
                  Shop By Effect
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {EFFECTS_LIST.map((eff) => {
                    const IconComp = eff.icon;
                    const isSelected = selectedEffect === eff.name;
                    return (
                      <button
                        key={eff.name}
                        type="button"
                        onClick={() => handleEffectClick(eff.name, eff.targetTab)}
                        className={`effect-card group flex items-center justify-center gap-3.5 py-5 px-6 rounded-xl bg-[#0B1F14] hover:bg-[#133322] text-white transition-all duration-200 cursor-pointer shadow-sm card-lift border ${
                          isSelected
                            ? 'border-[#9FE800] ring-2 ring-[#9FE800]/30'
                            : 'border-transparent'
                        }`}
                      >
                        <IconComp className="w-7 h-7 text-white group-hover:text-[#9FE800] transition-colors stroke-[1.7]" />
                        <span className="text-xl font-bold tracking-tight">{eff.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 10. FAQS & SHIPPING FAQS */}
            <section id="faq-section" className="bg-[#FBF7EE] py-16 sm:py-20 px-5 sm:px-8">
              <div className="max-w-[1160px] mx-auto space-y-20">
                <FaqBlock heading={'Frequently Asked\nQuestions'} items={GENERAL_FAQS} />
                <FaqBlock heading={"Shipping & Delivery\nFAQ'S"} items={SHIPPING_FAQS} />
              </div>
            </section>

            <StateSelectorBar
              selectedState={selectedState}
              onOpenStateModal={() => setStateModalOpen(true)}
            />
          </main>
        ) : currentRoute.view === 'blog' ? (
          <BlogPage
            selectedState={selectedState}
            onOpenStateModal={() => setStateModalOpen(true)}
          />
        ) : (
          <CollectionPage
            route={currentRoute}
            selectedState={selectedState}
            onAddToCart={handleAddToCart}
            onOpenStateModal={() => setStateModalOpen(true)}
          />
        )}
      </div>

      {/* SHARED FOOTER */}
      <FooterSection
        onNavigate={setCurrentRoute}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenSubInfo={() => setSubInfoOpen(true)}
        onShowToast={showToast}
      />

      {/* INTERACTIVE DRAWERS & MODALS */}
      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={handleAddToCart}
      />
      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
      <SubscriptionDetailModal isOpen={subInfoOpen} onClose={() => setSubInfoOpen(false)} />
      <SampleBundlesModal
        isOpen={bundlesOpen}
        onClose={() => setBundlesOpen(false)}
        onAddBundle={(product) =>
          handleAddToCart({
            product,
            purchaseType: 'one-time',
            frequency: 'One Time',
            unitPrice: product.price,
          })
        }
      />
      <StateSelectorModal
        isOpen={stateModalOpen}
        selectedState={selectedState}
        onSelectState={setSelectedState}
        onClose={() => setStateModalOpen(false)}
      />
    </div>
  );
}
