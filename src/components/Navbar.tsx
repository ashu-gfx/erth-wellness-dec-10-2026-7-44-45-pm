import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ChevronDown,
  ChevronUp,
  Dog,
  Heart,
  Lightbulb,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Sparkles,
  User,
  X,
  Activity,
} from 'lucide-react';
import { PageRoute, VisualKey } from '../data/storeData';
import { ProductVisual } from './ProductVisual';

interface NavbarProps {
  currentRoute: PageRoute;
  cartCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenStateSelector: () => void;
  onShowToast: (msg: string) => void;
}

const MiniThumb: React.FC<{ visualKey: VisualKey; alt: string }> = ({ visualKey, alt }) => (
  <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#F5F1E8] shrink-0 border border-[#ECE7DA]">
    <ProductVisual visualKey={visualKey} alt={alt} />
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  cartCount,
  onNavigate,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
  onOpenStateSelector,
  onShowToast,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'shop' | 'more' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  const isLightHeader = currentRoute.view !== 'home' || activeMenu !== null;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!activeMenu || !megaRef.current) return;
    gsap.fromTo(
      megaRef.current,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [activeMenu]);

  const navigateAndClose = (route: PageRoute) => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToFaqOrNavigate = () => {
    setActiveMenu(null);
    const el = document.getElementById('faq-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate({ view: 'home' });
      window.setTimeout(() => {
        document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <div
      className="fixed top-0 inset-x-0 z-40"
      onMouseLeave={() => setActiveMenu(null)}
    >
      <header
        className={`transition-all duration-250 ${
          isLightHeader
            ? 'bg-[#FBF7EE] text-[#141814] border-b border-[#E7E0D0] py-3 shadow-xs'
            : scrolled
              ? 'bg-[#0B1F14]/94 text-white backdrop-blur-md shadow-lg border-b border-white/10 py-3'
              : 'bg-gradient-to-b from-black/50 to-transparent text-white py-4'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Left Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-[11px] font-semibold tracking-[0.08em] uppercase">
            <button
              type="button"
              onMouseEnter={() => setActiveMenu('shop')}
              onClick={() => setActiveMenu((prev) => (prev === 'shop' ? null : 'shop'))}
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeMenu === 'shop'
                  ? 'underline underline-offset-4 decoration-2'
                  : isLightHeader
                    ? 'hover:text-[#2D5E3C]'
                    : 'hover:text-[#9FE800]'
              }`}
            >
              <span>SHOP BY</span>
              {activeMenu === 'shop' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMenu(null)}
              onClick={() => navigateAndClose({ view: 'blog' })}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currentRoute.view === 'blog'
                  ? 'underline underline-offset-4 decoration-2'
                  : isLightHeader
                    ? 'hover:text-[#2D5E3C]'
                    : 'hover:text-[#9FE800]'
              }`}
            >
              BLOG
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMenu('more')}
              onClick={() => setActiveMenu((prev) => (prev === 'more' ? null : 'more'))}
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeMenu === 'more'
                  ? 'underline underline-offset-4 decoration-2'
                  : isLightHeader
                    ? 'hover:text-[#2D5E3C]'
                    : 'hover:text-[#9FE800]'
              }`}
            >
              <span>MORE</span>
              {activeMenu === 'more' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMenu(null)}
              onClick={onOpenAccount}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isLightHeader ? 'hover:text-[#2D5E3C]' : 'hover:text-[#9FE800]'
              }`}
            >
              ACCOUNT LOGIN
            </button>
          </nav>

          {/* Center Stacked Brand Mark */}
          <button
            type="button"
            onClick={() => navigateAndClose({ view: 'home' })}
            className="flex flex-col items-center justify-center leading-[0.8] select-none shrink-0 cursor-pointer"
            aria-label="Erth Wellness Home"
          >
            <span className="font-serif font-extrabold text-[22px] sm:text-[25px] tracking-[-0.04em]">
              Erth
            </span>
            <span className="font-serif font-extrabold text-[20px] sm:text-[23px] tracking-[-0.04em]">
              wellness
            </span>
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className={`hidden sm:inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.08em] uppercase whitespace-nowrap cursor-pointer transition-colors ${
                isLightHeader
                  ? 'px-4 py-1.5 rounded-full bg-[#EFECE3] border border-[#CCC7B8] text-[#1D221D] hover:border-[#141814]'
                  : 'border-b border-white/50 pb-1 text-white/95 hover:text-[#9FE800] hover:border-[#9FE800]'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>SEARCH PRODUCTS</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account login"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-black/5 cursor-pointer"
            >
              <User className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#9FE800] text-[#0B1F14] text-[10px] font-extrabold flex items-center justify-center tabular-nums shadow">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* SHOP BY FULL-WIDTH MEGA MENU (Matches shop_by_mega_menu_32252f33.png) */}
      {activeMenu === 'shop' && (
        <div
          ref={megaRef}
          className="hidden lg:block bg-[#FBF7EE] text-[#141814] border-b border-[#E5DEC9] shadow-2xl max-h-[82vh] overflow-y-auto"
        >
          <div className="max-w-[1380px] mx-auto px-8 py-6 grid grid-cols-12 gap-6">
            {/* Column 1: Product Type + Gummy Type + Chocolates + Tinctures */}
            <div className="col-span-5 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-[#141814] mb-3">Product Type</h4>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'Sample Sizes', key: 'sample-stardust' as VisualKey, route: { view: 'sample-sizes' } as PageRoute },
                    { label: 'Gummies', key: 'sleep-blackberry' as VisualKey, route: { view: 'mushroom-gummies' } as PageRoute },
                    { label: 'Chocolate', key: 'choc-cookies' as VisualKey, route: { view: 'chocolates' } as PageRoute },
                    { label: 'Tinctures', key: 'calm-tincture' as VisualKey, route: { view: 'collection', title: 'All Tinctures', filterType: 'Tinctures' } as PageRoute },
                    { label: 'Disposables & Pre-Rolls', key: 'disposables-fvkd' as VisualKey, route: { view: 'collection', title: 'Disposables & Pre-Rolls', filterType: 'Disposables & Pre-Rolls' } as PageRoute },
                    { label: 'CBD Vape Juice', key: 'sleep-drops' as VisualKey, route: { view: 'collection', title: 'CBD Vape Juice', filterType: 'Tinctures' } as PageRoute },
                    { label: 'Topicals', key: 'topical-joint' as VisualKey, route: { view: 'topicals' } as PageRoute },
                    { label: 'Pets', key: 'pets-chews' as VisualKey, route: { view: 'collection', title: 'Daily Pet Co.', filterBrand: 'DAILY PET CO.' } as PageRoute },
                    { label: 'Growing Kits & Seeds', key: 'lions-mane' as VisualKey, route: { view: 'collection', title: 'Growing Kits & Seeds', filterType: 'Gummies' } as PageRoute },
                    { label: 'Beverages', key: 'energy-cans' as VisualKey, route: { view: 'collection', title: 'Energy + Hydration Beverages', filterBrand: 'DĀLY' } as PageRoute },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigateAndClose(item.route)}
                      className="flex items-center gap-2.5 bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-lg p-2 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                    >
                      <MiniThumb visualKey={item.key} alt={item.label} />
                      <span className="text-[11px] font-semibold text-[#1E221E] leading-tight">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#141814] mb-3">Gummy Type</h4>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'Gummies for Sleep', key: 'sleep-blackberry' as VisualKey, route: { view: 'sleep-recovery' } as PageRoute },
                    { label: 'Mushroom Gummies', key: 'stardust-blue' as VisualKey, route: { view: 'mushroom-gummies' } as PageRoute },
                    { label: 'Relief & Recovery Gummies', key: 'recover-strawberry' as VisualKey, route: { view: 'collection', title: 'Relief & Recovery Gummies', filterEffect: 'Pain & Relief' } as PageRoute },
                    { label: 'Lions Mane Gummies', key: 'lions-mane' as VisualKey, route: { view: 'collection', title: "Lion's Mane Gummies", filterEffect: 'Focus & Creativity' } as PageRoute },
                    { label: 'THC Free Gummies', key: 'sample-stress-orange' as VisualKey, route: { view: 'sample-sizes' } as PageRoute },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigateAndClose(item.route)}
                      className="flex items-center gap-2.5 bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-lg p-2 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                    >
                      <MiniThumb visualKey={item.key} alt={item.label} />
                      <span className="text-[11px] font-semibold text-[#1E221E] leading-tight">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#141814] mb-3">Chocolates</h4>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ view: 'chocolates' })}
                    className="flex items-center gap-2.5 bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-lg p-2 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                  >
                    <MiniThumb visualKey="choc-cookies" alt="Mushroom Chocolates" />
                    <span className="text-[11px] font-semibold text-[#1E221E] leading-tight">
                      Mushroom Chocolates
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#141814] mb-3">Tinctures</h4>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'Broad Spectrum (THC Free*)', key: 'calm-tincture' as VisualKey, route: { view: 'collection', title: 'Broad Spectrum Tinctures', filterType: 'Tinctures' } as PageRoute },
                    { label: 'CBD Drops for Pets', key: 'pets-tincture' as VisualKey, route: { view: 'collection', title: 'CBD Drops for Pets', filterBrand: 'DAILY PET CO.' } as PageRoute },
                    { label: 'for Sleep', key: 'sleep-drops' as VisualKey, route: { view: 'sleep-recovery' } as PageRoute },
                    { label: 'Water Soluble Fast-Acting', key: 'sleep-drops' as VisualKey, route: { view: 'sleep-recovery' } as PageRoute },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigateAndClose(item.route)}
                      className="flex items-center gap-2.5 bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-lg p-2 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                    >
                      <MiniThumb visualKey={item.key} alt={item.label} />
                      <span className="text-[11px] font-semibold text-[#1E221E] leading-tight">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Best Sellers */}
            <div className="col-span-2">
              <h4 className="text-xs font-bold text-[#141814] mb-3">Best Sellers</h4>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => navigateAndClose({ view: 'mushroom-gummies' })}
                  className="w-full bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-xl p-3.5 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden mb-2">
                    <ProductVisual visualKey="stardust-blue" alt="Mushroom Gummies" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#1E221E]">Mushroom Gummies</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateAndClose({ view: 'sleep-recovery' })}
                  className="w-full bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-xl p-3.5 flex flex-col items-center text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden mb-2">
                    <ProductVisual visualKey="sleep-blackberry" alt="Sleep+ Gummies" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#1E221E]">Sleep+ Gummies</span>
                </button>
              </div>
            </div>

            {/* Column 3: Effect & Benefit */}
            <div className="col-span-2">
              <h4 className="text-xs font-bold text-[#141814] mb-3">Effect &amp; Benefit</h4>
              <div className="space-y-2.5">
                {[
                  { label: 'Sleep + Recovery', icon: Moon, color: 'text-[#6D28D9]', route: { view: 'sleep-recovery' } as PageRoute },
                  { label: 'Stress & Anxiety', icon: Sparkles, color: 'text-[#2563EB]', route: { view: 'collection', title: 'Stress & Anxiety Relief', filterEffect: 'Stress & Anxiety' } as PageRoute },
                  { label: 'Pain & Relief', icon: Activity, color: 'text-[#EA580C]', route: { view: 'topicals' } as PageRoute },
                  { label: 'Focus & Creativity', icon: Lightbulb, color: 'text-[#0891B2]', route: { view: 'collection', title: 'Focus & Creativity', filterEffect: 'Focus & Creativity' } as PageRoute },
                  { label: 'Recreational Use', icon: Heart, color: 'text-[#DB2777]', route: { view: 'mushroom-gummies' } as PageRoute },
                  { label: 'Pets', icon: Dog, color: 'text-[#92400E]', route: { view: 'collection', title: 'Daily Pet Co.', filterBrand: 'DAILY PET CO.' } as PageRoute },
                ].map((eff) => {
                  const IconComp = eff.icon;
                  return (
                    <button
                      key={eff.label}
                      type="button"
                      onClick={() => navigateAndClose(eff.route)}
                      className="w-full bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-xl py-3 px-3 flex flex-col items-center justify-center gap-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                    >
                      <IconComp className={`w-6 h-6 ${eff.color} stroke-[1.6]`} />
                      <span className="text-[11px] font-semibold text-[#1E221E]">{eff.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 4: Brand */}
            <div className="col-span-3">
              <h4 className="text-xs font-bold text-[#141814] mb-3">Brand</h4>
              <div className="space-y-2.5 max-w-[210px]">
                {[
                  {
                    label: 'Erth Wellness',
                    mark: (
                      <div className="font-serif font-extrabold text-[15px] leading-[0.82] text-[#177E49]">
                        Erth
                        <br />
                        wellness
                      </div>
                    ),
                    route: { view: 'home' } as PageRoute,
                  },
                  {
                    label: 'Road Trip',
                    mark: (
                      <div className="font-serif italic font-black text-sm text-[#141814] border border-[#141814] rounded-full px-2.5 py-0.5">
                        Road Trip
                      </div>
                    ),
                    route: { view: 'mushroom-gummies' } as PageRoute,
                  },
                  {
                    label: 'Happy Caps',
                    mark: (
                      <div className="font-black text-xs tracking-tight bg-[#FFE135] text-[#141814] px-2.5 py-1 rounded">
                        Happy Caps
                      </div>
                    ),
                    route: { view: 'collection', title: 'Happy Caps', filterBrand: 'HAPPY CAPS' } as PageRoute,
                  },
                  {
                    label: 'DĀLY',
                    mark: (
                      <div className="font-sans font-semibold tracking-[0.35em] text-sm text-[#141814]">
                        DĀLY
                      </div>
                    ),
                    route: { view: 'collection', title: 'DĀLY Beverages', filterBrand: 'DĀLY' } as PageRoute,
                  },
                  {
                    label: 'Daily Pet Co.',
                    mark: (
                      <div className="font-sans font-black text-xs leading-none text-[#1E3A8A]">
                        DAILY
                        <br />
                        PET CO.
                      </div>
                    ),
                    route: { view: 'collection', title: 'Daily Pet Co.', filterBrand: 'DAILY PET CO.' } as PageRoute,
                  },
                ].map((brand) => (
                  <button
                    key={brand.label}
                    type="button"
                    onClick={() => navigateAndClose(brand.route)}
                    className="w-full bg-white hover:ring-1 hover:ring-[#0B1F14]/30 rounded-xl py-2.5 px-4 flex flex-col items-center justify-center gap-1 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all cursor-pointer"
                  >
                    {brand.mark}
                    <span className="text-[10.5px] font-semibold text-[#1E221E]">{brand.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MORE FULL-WIDTH MEGA MENU (Matches more_mega_menu_b803bf73.png) */}
      {activeMenu === 'more' && (
        <div
          ref={megaRef}
          className="hidden lg:block bg-[#FBF7EE] text-[#2B302B] border-b border-[#E5DEC9] shadow-xl"
        >
          <div className="max-w-[1400px] mx-auto px-10 py-6">
            <ul className="lg:pl-[175px] xl:pl-[215px] space-y-2.5 text-[12.5px] font-medium">
              {[
                { label: 'Exclusive Discounts', action: () => navigateAndClose({ view: 'sample-sizes' }) },
                { label: 'Affiliate Program', action: () => onShowToast('Affiliate Program: Earn 20% commission per referral.') },
                { label: 'Affiliate Login', action: () => onOpenAccount() },
                { label: 'Manage my Subscription', action: () => onOpenAccount() },
                { label: 'Wholesale Inquiry', action: () => onShowToast('Wholesale Team: wholesale@erthwellness.com') },
                { label: 'Contact Us', action: scrollToFaqOrNavigate },
                { label: 'Returns & Exchanges', action: () => onShowToast('30-Day Money-Back Guarantee — contact support@erthwellness.com') },
                {
                  label: 'Change Shipping State Selection',
                  action: () => {
                    setActiveMenu(null);
                    onOpenStateSelector();
                  },
                },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="hover:text-[#0B1F14] hover:underline underline-offset-4 cursor-pointer transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1F14] text-white border-t border-white/10 px-5 py-4 space-y-2 shadow-2xl max-h-[80vh] overflow-y-auto">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#9FE800] pb-1">
            Shop Collections
          </div>
          {[
            { label: 'Home Storefront', route: { view: 'home' } as PageRoute },
            { label: 'Mushroom Gummies (Best Sellers)', route: { view: 'mushroom-gummies' } as PageRoute },
            { label: 'All Chocolates', route: { view: 'chocolates' } as PageRoute },
            { label: 'Sample Sizes', route: { view: 'sample-sizes' } as PageRoute },
            { label: 'All Topicals', route: { view: 'topicals' } as PageRoute },
            { label: 'Sleep + Recovery (CBN)', route: { view: 'sleep-recovery' } as PageRoute },
            { label: 'Wellness Blog', route: { view: 'blog' } as PageRoute },
          ].map((navItem) => (
            <button
              key={navItem.label}
              type="button"
              onClick={() => navigateAndClose(navItem.route)}
              className="block w-full text-left py-2.5 text-sm font-semibold border-b border-white/10"
            >
              {navItem.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAccount();
            }}
            className="block w-full text-left py-2.5 text-sm font-semibold text-[#9FE800]"
          >
            Account Login
          </button>
        </div>
      )}
    </div>
  );
};
