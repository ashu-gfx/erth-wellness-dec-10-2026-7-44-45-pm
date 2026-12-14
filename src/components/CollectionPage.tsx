import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, ChevronUp, FileCheck2, FlaskConical, Star, X } from 'lucide-react';
import {
  ASSETS,
  COLLECTION_PRODUCTS,
  GENERAL_FAQS,
  PageRoute,
  PRODUCTS,
  ProductItem,
  SHIPPING_FAQS,
  SLEEP_FAQS,
} from '../data/storeData';
import { ProductVisual } from './ProductVisual';
import { AddToCartPayload } from './ProductCard';
import {
  FaqBlock,
  StateSelectorBar,
  TestimonialsCarouselSection,
  TrustworthySection,
} from './SharedSections';

interface CollectionPageProps {
  route: Exclude<PageRoute, { view: 'home' } | { view: 'blog' }>;
  selectedState: string;
  onAddToCart: (payload: AddToCartPayload) => void;
  onOpenStateModal: () => void;
}

const SIZE_OPTIONS = [
  { label: '2-Piece Sample Pouch', multiplier: 1 },
  { label: '4-Piece Travel Pouch', multiplier: 2 },
  { label: '8-Piece Full Size Pouch', multiplier: 3.99 },
];

export const CollectionPage: React.FC<CollectionPageProps> = ({
  route,
  selectedState,
  onAddToCart,
  onOpenStateModal,
}) => {
  const gridRef = useRef<HTMLDivElement>(null);

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedEffects, setSelectedEffects] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedGummyTypes, setSelectedGummyTypes] = useState<string[]>([]);
  const [selectedChocTypes, setSelectedChocTypes] = useState<string[]>([]);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    brand: true,
    effect: false,
    type: false,
    gummy: false,
    chocolate: false,
  });
  const [optionProduct, setOptionProduct] = useState<ProductItem | null>(null);
  const [chosenPackIdx, setChosenPackIdx] = useState(0);

  // Reset sidebar filters on route switch
  useEffect(() => {
    setSelectedBrands([]);
    setSelectedEffects([]);
    setSelectedTypes([]);
    setSelectedGummyTypes([]);
    setSelectedChocTypes([]);
  }, [route]);

  const baseProducts = useMemo(() => {
    const combined = [...COLLECTION_PRODUCTS, ...PRODUCTS];
    // Deduplicate by id
    const uniqueMap = new Map<string, ProductItem>();
    combined.forEach((p) => {
      if (!uniqueMap.has(p.id)) uniqueMap.set(p.id, p);
    });
    const all = Array.from(uniqueMap.values());

    if (route.view === 'chocolates') {
      return COLLECTION_PRODUCTS.filter((p) => p.collections?.includes('chocolates'));
    }
    if (route.view === 'sample-sizes') {
      return COLLECTION_PRODUCTS.filter((p) => p.collections?.includes('sample-sizes'));
    }
    if (route.view === 'topicals') {
      return COLLECTION_PRODUCTS.filter((p) => p.collections?.includes('topicals'));
    }
    if (route.view === 'sleep-recovery') {
      return COLLECTION_PRODUCTS.filter((p) => p.collections?.includes('sleep-recovery'));
    }
    if (route.view === 'mushroom-gummies') {
      const items = COLLECTION_PRODUCTS.filter((p) =>
        p.collections?.includes('mushroom-gummies')
      );
      // Match screenshot order: Gummies first (rows 1-3), Chocolates in row 4
      const gummies = items.filter((p) => p.productType === 'Gummies').slice(0, 12);
      const chocolates = items.filter((p) => p.productType === 'Chocolate');
      return [...gummies, ...chocolates];
    }
    if (route.view === 'collection') {
      return all.filter((p) => {
        if (route.filterBrand && p.brand !== route.filterBrand) return false;
        if (route.filterType && p.productType !== route.filterType) return false;
        if (route.filterEffect && !p.effects.includes(route.filterEffect)) return false;
        return true;
      });
    }
    return COLLECTION_PRODUCTS;
  }, [route]);

  const brandCounts = useMemo(() => {
    const map = new Map<string, number>();
    baseProducts.forEach((p) => {
      if (p.brand) map.set(p.brand, (map.get(p.brand) || 0) + 1);
    });
    return Array.from(map.entries());
  }, [baseProducts]);

  const effectOptions = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => p.effects.forEach((e) => set.add(e)));
    return Array.from(set);
  }, [baseProducts]);

  const typeOptions = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => {
      if (p.productType) set.add(p.productType);
    });
    return Array.from(set);
  }, [baseProducts]);

  const gummyTypeOptions = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => {
      if (p.gummyType) set.add(p.gummyType);
    });
    return Array.from(set);
  }, [baseProducts]);

  const chocTypeOptions = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => {
      if (p.chocolateType) set.add(p.chocolateType);
    });
    return Array.from(set);
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    return baseProducts.filter((p) => {
      if (selectedBrands.length > 0 && (!p.brand || !selectedBrands.includes(p.brand))) {
        return false;
      }
      if (
        selectedEffects.length > 0 &&
        !p.effects.some((e) => selectedEffects.includes(e))
      ) {
        return false;
      }
      if (selectedTypes.length > 0 && (!p.productType || !selectedTypes.includes(p.productType))) {
        return false;
      }
      if (
        selectedGummyTypes.length > 0 &&
        (!p.gummyType || !selectedGummyTypes.includes(p.gummyType))
      ) {
        return false;
      }
      if (
        selectedChocTypes.length > 0 &&
        (!p.chocolateType || !selectedChocTypes.includes(p.chocolateType))
      ) {
        return false;
      }
      return true;
    });
  }, [
    baseProducts,
    selectedBrands,
    selectedEffects,
    selectedTypes,
    selectedGummyTypes,
    selectedChocTypes,
  ]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.col-card');
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [filteredProducts, route]);

  const toggleArr = (val: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  // Page Meta Configuration matching screenshots
  const pageConfig = useMemo(() => {
    if (route.view === 'chocolates') {
      return {
        kicker: 'CRAFTED IN THE USA. TRUSTED WORLDWIDE.',
        heroTitle: 'wellness, powered by nature',
        heroImg: ASSETS.hero,
        title: 'All Chocolates',
        subtitle:
          'During the summer months, we cannot guarantee that your chocolate shipment will not be affected by heat. In addition to an insulated shipping kit, we strongly recommend selecting an expedited shipping option at checkout.',
        showBillboard: true,
        showSidebar: true,
        showHero: true,
      };
    }
    if (route.view === 'topicals') {
      return {
        kicker: 'CRAFTED IN THE USA. TRUSTED WORLDWIDE.',
        heroTitle: 'wellness, powered by nature',
        heroImg: ASSETS.roadTrip,
        title: 'All Topicals',
        subtitle: '',
        showBillboard: false,
        showSidebar: true,
        showHero: true,
      };
    }
    if (route.view === 'sleep-recovery') {
      return {
        kicker: 'NIGHTTIME FORMULAS',
        heroTitle: 'our best-selling sleep products',
        heroImg: ASSETS.sleepGummies,
        title: 'CBN for Sleep - Turn to Erth Wellness and Sleep More Soundly Every Night!',
        subtitle: '',
        showBillboard: true,
        showSidebar: true,
        showHero: true,
      };
    }
    if (route.view === 'mushroom-gummies') {
      return {
        kicker: 'HAVE A NICE TRIP',
        heroTitle: 'mushroom gummies for modern explorers',
        heroImg: ASSETS.roadTrip,
        title: '',
        subtitle: '',
        showBillboard: false,
        showSidebar: true,
        showHero: true,
      };
    }
    if (route.view === 'sample-sizes') {
      return {
        kicker: '',
        heroTitle: '',
        heroImg: '',
        title: '',
        subtitle: '',
        showBillboard: false,
        showSidebar: false,
        showHero: false,
      };
    }
    return {
      kicker: 'CRAFTED IN THE USA. TRUSTED WORLDWIDE.',
      heroTitle: 'wellness, powered by nature',
      heroImg: ASSETS.lionsMane,
      title: route.title,
      subtitle: '',
      showBillboard: false,
      showSidebar: true,
      showHero: true,
    };
  }, [route]);

  return (
    <div className="pt-[64px] bg-[#FBF7EE] min-h-screen text-[#141814]">
      {/* SUBPAGE HERO BANNER */}
      {pageConfig.showHero && (
        <div className="relative">
          <div className="relative h-[240px] sm:h-[290px] overflow-hidden bg-[#1D2D21]">
            <img
              src={pageConfig.heroImg}
              alt={pageConfig.heroTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2D382F]/80 via-[#3D4A3F]/45 to-black/35" />

            <div className="relative z-10 max-w-[1260px] mx-auto h-full px-5 sm:px-10 flex items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-white/95 mb-2">
                  {pageConfig.kicker}
                </div>
                <h1 className="text-3xl sm:text-[46px] font-bold text-white leading-[1.06] tracking-[-0.02em] [text-wrap:balance]">
                  {pageConfig.heroTitle}
                </h1>
              </div>

              {pageConfig.showBillboard && (
                <div className="hidden md:flex flex-col items-center justify-center bg-[#EBE6DB] text-[#141814] border-4 border-[#232623] rounded-md px-5 py-4 shadow-2xl max-w-[260px] text-center">
                  <span className="text-[8px] font-bold tracking-widest uppercase bg-[#177E49] text-white px-2 py-0.5 rounded-sm mb-2">
                    Erth Wellness
                  </span>
                  <p className="font-serif font-bold text-sm leading-snug">
                    You don&apos;t need to sleep longer.
                    <br />
                    You need to sleep better.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Floating 3-Badge Trust Bar */}
          <div className="relative z-20 -mt-7 max-w-[820px] mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { badge: '21+', text: 'For Adults 21 Or\nOlder' },
                { icon: FlaskConical, text: '100% Lab\nTested' },
                { icon: FileCheck2, text: 'No Prescription\nRequired' },
              ].map((pill, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#DFD8C8] shadow-md px-4 py-3 flex items-center gap-3 justify-center sm:justify-start"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#9FE800] text-[#0B1F14] flex items-center justify-center font-extrabold text-xs shrink-0">
                    {pill.badge ? (
                      pill.badge
                    ) : pill.icon ? (
                      <pill.icon className="w-5 h-5 stroke-[2]" />
                    ) : null}
                  </div>
                  <span className="text-xs font-bold text-[#181B18] whitespace-pre-line leading-tight">
                    {pill.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MAIN COLLECTION SECTION */}
      <section className="max-w-[1260px] mx-auto px-5 sm:px-8 pt-12 pb-16">
        {pageConfig.title && (
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#141814] leading-tight">
              {pageConfig.title}
            </h2>
            {pageConfig.subtitle && (
              <p className="mt-3 text-xs sm:text-[13px] italic text-[#4E534E] leading-relaxed">
                {pageConfig.subtitle}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* LEFT FILTER SIDEBAR */}
          {pageConfig.showSidebar && (
            <aside className="w-full lg:w-[220px] shrink-0 space-y-4">
              <div className="text-xs font-bold text-[#141814]">Filter:</div>

              {/* Brand */}
              <div className="border-t border-[#E0D9C8] pt-3">
                <button
                  type="button"
                  onClick={() => setOpenGroups((p) => ({ ...p, brand: !p.brand }))}
                  className="w-full flex items-center justify-between text-xs font-semibold text-[#181B18] cursor-pointer"
                >
                  <span>Brand</span>
                  {openGroups.brand ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
                {openGroups.brand && (
                  <div className="mt-2.5 space-y-2">
                    {brandCounts.map(([brand, count]) => (
                      <label
                        key={brand}
                        className="flex items-center gap-2 text-[11px] font-medium text-[#2E332E] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => toggleArr(brand, setSelectedBrands)}
                          className="rounded border-[#BEB8A8] accent-[#0B1F14]"
                        />
                        <span>
                          {brand} ({count})
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Effect & Benefits */}
              <div className="border-t border-[#E0D9C8] pt-3">
                <button
                  type="button"
                  onClick={() => setOpenGroups((p) => ({ ...p, effect: !p.effect }))}
                  className="w-full flex items-center justify-between text-xs font-semibold text-[#181B18] cursor-pointer"
                >
                  <span>Effect &amp; Benefits</span>
                  {openGroups.effect ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
                {openGroups.effect && (
                  <div className="mt-2.5 space-y-2">
                    {effectOptions.map((eff) => (
                      <label
                        key={eff}
                        className="flex items-center gap-2 text-[11px] font-medium text-[#2E332E] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedEffects.includes(eff)}
                          onChange={() => toggleArr(eff, setSelectedEffects)}
                          className="rounded border-[#BEB8A8] accent-[#0B1F14]"
                        />
                        <span>{eff}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Type */}
              <div className="border-t border-[#E0D9C8] pt-3">
                <button
                  type="button"
                  onClick={() => setOpenGroups((p) => ({ ...p, type: !p.type }))}
                  className="w-full flex items-center justify-between text-xs font-semibold text-[#181B18] cursor-pointer"
                >
                  <span>Product Type</span>
                  {openGroups.type ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
                {openGroups.type && (
                  <div className="mt-2.5 space-y-2">
                    {typeOptions.map((tp) => (
                      <label
                        key={tp}
                        className="flex items-center gap-2 text-[11px] font-medium text-[#2E332E] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(tp)}
                          onChange={() => toggleArr(tp, setSelectedTypes)}
                          className="rounded border-[#BEB8A8] accent-[#0B1F14]"
                        />
                        <span>{tp}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Gummy Type */}
              {gummyTypeOptions.length > 0 && (
                <div className="border-t border-[#E0D9C8] pt-3">
                  <button
                    type="button"
                    onClick={() => setOpenGroups((p) => ({ ...p, gummy: !p.gummy }))}
                    className="w-full flex items-center justify-between text-xs font-semibold text-[#181B18] cursor-pointer"
                  >
                    <span>Gummy Type</span>
                    {openGroups.gummy ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                  {openGroups.gummy && (
                    <div className="mt-2.5 space-y-2">
                      {gummyTypeOptions.map((gt) => (
                        <label
                          key={gt}
                          className="flex items-center gap-2 text-[11px] font-medium text-[#2E332E] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedGummyTypes.includes(gt)}
                            onChange={() => toggleArr(gt, setSelectedGummyTypes)}
                            className="rounded border-[#BEB8A8] accent-[#0B1F14]"
                          />
                          <span>{gt}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Chocolate Type */}
              {chocTypeOptions.length > 0 && (
                <div className="border-t border-[#E0D9C8] pt-3">
                  <button
                    type="button"
                    onClick={() => setOpenGroups((p) => ({ ...p, chocolate: !p.chocolate }))}
                    className="w-full flex items-center justify-between text-xs font-semibold text-[#181B18] cursor-pointer"
                  >
                    <span>Chocolate Type</span>
                    {openGroups.chocolate ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                  {openGroups.chocolate && (
                    <div className="mt-2.5 space-y-2">
                      {chocTypeOptions.map((ct) => (
                        <label
                          key={ct}
                          className="flex items-center gap-2 text-[11px] font-medium text-[#2E332E] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedChocTypes.includes(ct)}
                            onChange={() => toggleArr(ct, setSelectedChocTypes)}
                            className="rounded border-[#BEB8A8] accent-[#0B1F14]"
                          />
                          <span>{ct}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(selectedBrands.length > 0 ||
                selectedEffects.length > 0 ||
                selectedTypes.length > 0 ||
                selectedGummyTypes.length > 0 ||
                selectedChocTypes.length > 0) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedEffects([]);
                    setSelectedTypes([]);
                    setSelectedGummyTypes([]);
                    setSelectedChocTypes([]);
                  }}
                  className="text-[11px] font-semibold text-[#3B5BFF] underline cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </aside>
          )}

          {/* PRODUCT GRID */}
          <div className="flex-1 w-full">
            {filteredProducts.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-2xl border border-[#EAE3D2]">
                <p className="text-sm font-semibold text-[#2E332E]">
                  No products match the selected filters.
                </p>
              </div>
            ) : (
              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
              >
                {filteredProducts.map((product) => {
                  const isSamplePage = route.view === 'sample-sizes';
                  return (
                    <article
                      key={product.id}
                      className={`col-card group flex flex-col justify-between ${
                        isSamplePage
                          ? 'bg-white rounded-2xl border border-[#D4CCB8] p-3.5 shadow-[0_4px_14px_rgba(0,0,0,0.06)]'
                          : 'bg-transparent'
                      }`}
                    >
                      <div>
                        {/* Optional Sample Size Banner */}
                        {product.isSampleBanner && (
                          <div className="text-center pb-2">
                            <div className="text-[9px] font-extrabold tracking-widest uppercase text-[#374151]">
                              5-PIECE
                            </div>
                            <div className="font-sans font-black text-xl tracking-tight text-[#2A5B5F] leading-none">
                              SAMPLE SIZE
                            </div>
                          </div>
                        )}

                        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-[#EBE5D6]">
                          <ProductVisual visualKey={product.visualKey} alt={product.name} />
                          {product.isSoldOut && (
                            <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#1C201C] text-white text-[10px] font-semibold">
                              Sold out
                            </span>
                          )}
                        </div>

                        {/* Review Stars */}
                        {product.reviewsCount !== undefined && (
                          <div className="mt-2.5 flex items-center gap-1.5">
                            <div className="flex items-center gap-0.5 text-[#FBBF24]">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            <span className="text-[11px] text-[#5B605B] tabular-nums">
                              {product.reviewsCount} reviews
                            </span>
                          </div>
                        )}

                        <h3
                          className={`mt-1.5 text-[12.5px] font-bold text-[#141814] leading-[1.35] ${
                            isSamplePage ? 'text-center' : ''
                          }`}
                        >
                          {product.name}
                        </h3>

                        <div
                          className={`mt-2 text-[12.5px] font-semibold text-[#181B18] tabular-nums ${
                            isSamplePage ? 'text-center' : ''
                          }`}
                        >
                          {product.isFromPrice ? 'From ' : ''}${product.price.toFixed(2)} USD
                        </div>
                      </div>

                      <div className="mt-3">
                        {product.isSoldOut ? (
                          <button
                            type="button"
                            disabled
                            className={`w-full py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.06em] cursor-not-allowed ${
                              isSamplePage
                                ? 'bg-[#DDF49B] text-[#6F7B58]'
                                : 'border border-[#D8D3C6] text-[#9A968B] bg-white/50'
                            }`}
                          >
                            SOLD OUT
                          </button>
                        ) : product.isChooseOptions ? (
                          <button
                            type="button"
                            onClick={() => {
                              setChosenPackIdx(0);
                              setOptionProduct(product);
                            }}
                            className={`w-full py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                              isSamplePage
                                ? 'bg-[#B2F524] hover:bg-[#9FE800] text-[#0B1F14] border border-[#84B816]'
                                : 'bg-white border border-[#2C312C] text-[#141814] hover:bg-[#0B1F14] hover:text-white'
                            }`}
                          >
                            CHOOSE OPTIONS
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onAddToCart({
                                product,
                                purchaseType: 'one-time',
                                frequency: 'One Time',
                                unitPrice: product.price,
                              })
                            }
                            className={`w-full py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                              isSamplePage
                                ? 'bg-[#B2F524] hover:bg-[#9FE800] text-[#0B1F14] border border-[#84B816]'
                                : 'bg-white border border-[#2C312C] text-[#141814] hover:bg-[#0B1F14] hover:text-white'
                            }`}
                          >
                            ADD TO CART
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SLEEP + RECOVERY EDITORIAL SECTIONS (Matches shop_by_effective_benifits_sleep_recovery_f67b8fb6.png) */}
      {route.view === 'sleep-recovery' && (
        <>
          <section className="bg-[#FBF7EE] py-14 px-5 sm:px-8 border-t border-[#ECE5D5]">
            <div className="max-w-[1160px] mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h2 className="text-[30px] sm:text-[38px] font-bold text-[#141814] tracking-[-0.02em]">
                  Built For Better Sleep, In Any Format.
                </h2>
                <p className="mt-3 text-xs sm:text-[13px] text-[#4E534E] leading-relaxed">
                  Not everyone wants the same bedtime routine. That&apos;s why our Sleep Collection
                  comes in multiple options—THC-free gummies, fast-acting drops, and high-potency
                  tinctures—crafted with targeted cannabinoid ratios and relaxing terpenes to
                  support deeper, longer-lasting rest.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    title: 'Sleep (CBN Nighttime Support)',
                    sub: 'Calm · Restful · Clear',
                    body: 'CBN Sleep Support In The Format You Prefer—THC-Free Gummies, Fast-Acting Drops, Or High-Potency Tinctures. Great For Light Sleepers, THC-Sensitive Users, And Anyone Who Wants An Easier Nightly Routine.',
                    img: ASSETS.sleepGummies,
                  },
                  {
                    title: 'Sleep+ (CBN + Low-Dose THC)',
                    sub: 'Deeper, Longer Sleep',
                    body: 'CBN + CBD With A Low Dose Of Delta-9 THC And Nighttime Terpenes To Help You Fall Asleep Faster, Stay Asleep Longer, And Wake Up Clear—Ideal For Tougher Nights.',
                    img: ASSETS.roadTrip,
                  },
                  {
                    title: 'Choose Your Nightly Routine',
                    sub: 'Gummies Or Tinctures',
                    body: 'Pick The Sleep Support That Fits Your Routine—THC-Free Options, Low-Dose THC Formulas, And Higher-Potency Tinctures For Flexible Nighttime Use.',
                    img: ASSETS.hero,
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="relative rounded-2xl overflow-hidden min-h-[340px] flex flex-col justify-between p-6 text-white shadow-lg"
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/80" />
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold leading-tight">{card.title}</h3>
                    </div>
                    <div className="relative z-10 space-y-2">
                      <div className="text-sm font-bold text-white">{card.sub}</div>
                      <p className="text-[11px] leading-relaxed text-white/85">{card.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What Is CBN? Split Section */}
          <section className="bg-[#FBF7EE] py-14 px-5 sm:px-8">
            <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <h2 className="text-[28px] sm:text-[34px] font-bold text-[#141814] tracking-[-0.02em]">
                  What Is CBN?
                </h2>
                <p className="text-sm text-[#373C37] leading-relaxed">
                  A minor cannabinoid (cannabinol) used in nighttime formulas for its calm,
                  wind-down character.
                </p>
                <div className="space-y-3 pt-2 text-xs sm:text-[13px] text-[#3F443F]">
                  <div>
                    <div className="font-bold text-[#141814]">Source</div>
                    <p>Extracted and purified from hemp; verified 0.0% THC on finished product testing.</p>
                  </div>
                  <div>
                    <div className="font-bold text-[#141814]">Choose if:</div>
                    <p>You want help settling in for bed, fewer wake-ups, and a smoother morning—without psychoactive THC.</p>
                  </div>
                  <div>
                    <div className="font-bold text-[#141814]">Why it matters:</div>
                    <p>CBN works together with a gentle microdose of botanical terpenes to support faster wind-down and more continuous rest.</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-xl aspect-[16/10] bg-[#0B162C]">
                  <img
                    src={ASSETS.cbnMolecule}
                    alt="CBN botanical molecular structure and golden oil drop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* TESTIMONIALS (for Chocolates, Topicals, Collection) */}
      {(route.view === 'chocolates' || route.view === 'topicals' || route.view === 'collection') && (
        <TestimonialsCarouselSection />
      )}

      {/* SLEEP FAQS ABOVE TRUST SECTION */}
      {route.view === 'sleep-recovery' && (
        <section className="bg-[#FBF7EE] py-14 px-5 sm:px-8">
          <div className="max-w-[1160px] mx-auto">
            <FaqBlock heading={'Frequently Asked\nQuestions'} items={SLEEP_FAQS} />
          </div>
        </section>
      )}

      {/* TRUSTWORTHY DARK FOREST SECTION */}
      {route.view !== 'sample-sizes' && <TrustworthySection oregonLabel />}

      {/* FAQS */}
      <section className="bg-[#FBF7EE] py-16 px-5 sm:px-8">
        <div className="max-w-[1160px] mx-auto space-y-16">
          {route.view === 'sleep-recovery' ? (
            <FaqBlock heading={"Shipping & Delivery\nFAQ'S"} items={SHIPPING_FAQS} />
          ) : (
            <>
              <FaqBlock heading={'Frequently Asked\nQuestions'} items={GENERAL_FAQS} />
              {route.view === 'mushroom-gummies' && (
                <FaqBlock heading={"Shipping & Delivery\nFAQ'S"} items={SHIPPING_FAQS} />
              )}
            </>
          )}
        </div>
      </section>

      <StateSelectorBar selectedState={selectedState} onOpenStateModal={onOpenStateModal} />

      {/* CHOOSE OPTIONS MODAL (for Desert Stardust Multi-Pack Gummies) */}
      {optionProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div onClick={() => setOptionProduct(null)} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative z-10 w-full max-w-md bg-[#FBF7EE] rounded-2xl shadow-2xl border border-[#E2DAC7] p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#0B1F14] leading-snug">
                  {optionProduct.name}
                </h3>
                <p className="text-xs text-[#545954] mt-1">Select pouch size below:</p>
              </div>
              <button
                type="button"
                onClick={() => setOptionProduct(null)}
                aria-label="Close options"
                className="w-8 h-8 rounded-full hover:bg-[#EAE3D2] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 mb-5">
              {SIZE_OPTIONS.map((opt, idx) => {
                const calculated = Number((optionProduct.price * opt.multiplier).toFixed(2));
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setChosenPackIdx(idx)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      chosenPackIdx === idx
                        ? 'border-[#0B1F14] bg-white shadow-xs'
                        : 'border-[#DDD6C5] bg-white/50 hover:border-[#9A9484]'
                    }`}
                  >
                    <span className="text-xs font-semibold text-[#141814]">{opt.label}</span>
                    <span className="text-xs font-bold text-[#0B1F14] tabular-nums">
                      ${calculated.toFixed(2)} USD
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const chosen = SIZE_OPTIONS[chosenPackIdx];
                const finalPrice = Number((optionProduct.price * chosen.multiplier).toFixed(2));
                onAddToCart({
                  product: {
                    ...optionProduct,
                    id: `${optionProduct.id}-${chosenPackIdx}`,
                    name: `${optionProduct.name} (${chosen.label})`,
                  },
                  purchaseType: 'one-time',
                  frequency: 'One Time',
                  unitPrice: finalPrice,
                });
                setOptionProduct(null);
              }}
              className="w-full py-3 rounded-full bg-[#9FE800] hover:bg-[#8FD100] text-[#0B1F14] text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Add Selected Size to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
