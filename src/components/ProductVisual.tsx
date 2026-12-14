import React, { useState } from 'react';
import { ASSETS, CategoryCardItem, VisualKey } from '../data/storeData';

interface CategoryVisualProps {
  type: CategoryCardItem['visualType'];
  alt: string;
}

export const CategoryVisual: React.FC<CategoryVisualProps> = ({ type, alt }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const imageMap: Partial<Record<CategoryCardItem['visualType'], string>> = {
    energy: ASSETS.energyCans,
    sleep: ASSETS.sleepGummies,
    roadtrip: ASSETS.roadTrip,
    lionsmane: ASSETS.lionsMane,
    pets: ASSETS.pets,
  };

  const src = imageMap[type];

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    );
  }

  if (type === 'happycaps') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F46B7A] via-[#D9465F] to-[#8C1D40] flex items-center justify-center relative overflow-hidden p-4 transition-transform duration-500 ease-out group-hover:scale-105">
        <div className="relative w-36 h-44 rounded-xl bg-gradient-to-b from-[#FFDE38] to-[#F5B700] shadow-2xl border-2 border-[#1B1917] flex flex-col items-center justify-center p-3 rotate-[-4deg]">
          <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#1B1917]/80">
            MICRODOSED
          </span>
          <div className="my-2 w-16 h-16 rounded-full bg-[#1B1917] flex items-center justify-center shadow-inner">
            <svg viewBox="0 0 64 64" className="w-12 h-12">
              <circle cx="32" cy="32" r="28" fill="#FFDE38" />
              <circle cx="22" cy="25" r="3.5" fill="#1B1917" />
              <circle cx="42" cy="25" r="3.5" fill="#1B1917" />
              <path
                d="M19 36 C23 45, 41 45, 45 36"
                fill="none"
                stroke="#1B1917"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="font-serif font-extrabold text-sm text-[#1B1917] leading-none">
            HAPPY CAPS
          </span>
          <span className="text-[8px] font-bold text-[#1B1917]/75 mt-1">PASSION FRUIT</span>
        </div>
      </div>
    );
  }

  if (type === 'disposables') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#7A6248] via-[#4A3B2B] to-[#1E1A15] flex items-center justify-center relative overflow-hidden p-4 transition-transform duration-500 ease-out group-hover:scale-105">
        <div className="flex items-end gap-2.5">
          <div className="w-16 h-40 rounded-lg bg-[#1C1C1E] border border-[#C6A253]/50 shadow-2xl flex flex-col items-center justify-between py-3 px-2">
            <div className="w-6 h-3 rounded-sm bg-[#C6A253]/80" />
            <div className="text-center">
              <div className="text-xs font-extrabold tracking-wider text-white">FV</div>
              <div className="text-xs font-extrabold tracking-wider text-[#C6A253]">KD</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-[#9FE800]" />
          </div>
          <div className="w-16 h-44 rounded-lg bg-[#F5F1E8] border border-[#D4C5A9] shadow-2xl flex flex-col items-center justify-between py-3 px-2">
            <div className="text-[8px] font-bold tracking-widest text-[#1B1917]">EXOTICS</div>
            <div className="text-center">
              <div className="text-sm font-black tracking-wider text-[#1B1917] leading-tight">
                FV
                <br />
                KD
              </div>
            </div>
            <span className="text-[7px] font-semibold uppercase text-[#6E6557]">3.5G RESERVE</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#133322] to-[#081A10] flex items-center justify-center p-4">
      <span className="text-white/80 font-serif text-lg font-bold">{alt}</span>
    </div>
  );
};

interface ProductVisualProps {
  visualKey: VisualKey;
  alt: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ visualKey, alt }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const photoMap: Partial<Record<VisualKey, string>> = {
    'lions-mane': ASSETS.lionsMane,
    'sleep-blackberry': ASSETS.sleepGummies,
    'energy-cans': ASSETS.energyCans,
    'sample-daly': ASSETS.energyCans,
    'road-trip-lime': ASSETS.roadTrip,
    'pets-chews': ASSETS.pets,
    'recover-strawberry': ASSETS.hero,
    'sample-recover-cbg': ASSETS.hero,
    'choc-cookies': ASSETS.chocolateBars,
    'topical-joint': ASSETS.topicalsRelief,
    'topical-serum': ASSETS.topicalsRelief,
  };

  const photoSrc = photoMap[visualKey];

  if (photoSrc && !imgFailed) {
    return (
      <img
        src={photoSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  // Bespoke studio product packaging vectors for every collection item
  const configs: Record<
    string,
    {
      bg: string;
      pouchBg: string;
      accent: string;
      brand: string;
      title: string;
      flavor: string;
      gummyColor: string;
      isSmiley?: boolean;
      isBottle?: boolean;
      isChocolate?: boolean;
      isTopical?: boolean;
      topicalColor?: string;
    }
  > = {
    'happy-caps': {
      bg: 'from-[#F9F6EE] to-[#EFE8D8]',
      pouchBg: 'from-[#FFE135] to-[#F5B400]',
      accent: '#18181B',
      brand: 'HAPPY CAPS x ROAD TRIP',
      title: 'MICRODOSED',
      flavor: 'PASSION FRUIT',
      gummyColor: '#F59E0B',
      isSmiley: true,
    },
    'road-trip-orange': {
      bg: 'from-[#FFF4E5] to-[#FFE2C2]',
      pouchBg: 'from-[#FF9F1C] to-[#EA580C]',
      accent: '#FFFFFF',
      brand: 'ROAD TRIP',
      title: 'MUSHROOM GUMMIES',
      flavor: 'ORANGE',
      gummyColor: '#FB923C',
    },
    'road-trip-pink': {
      bg: 'from-[#FFF0F3] to-[#FFD6DF]',
      pouchBg: 'from-[#FF6B8B] to-[#E11D48]',
      accent: '#FFFFFF',
      brand: 'ROAD TRIP',
      title: 'MUSHROOM GUMMIES',
      flavor: 'PINK LEMONADE',
      gummyColor: '#FB7185',
    },
    'disposables-fvkd': {
      bg: 'from-[#F2ECE1] to-[#E2D8C7]',
      pouchBg: 'from-[#27272A] to-[#09090B]',
      accent: '#D4AF37',
      brand: 'FVKD EXOTICS',
      title: '3.5G DISPOSABLE',
      flavor: 'RESERVE BLEND',
      gummyColor: '#9FE800',
    },
    'relief-balm': {
      bg: 'from-[#EDF4EE] to-[#DCEAE0]',
      pouchBg: 'from-[#143523] to-[#0A1F14]',
      accent: '#9FE800',
      brand: 'ERTH WELLNESS',
      title: 'DEEP RELIEF BALM',
      flavor: '1500MG MENTHOL',
      gummyColor: '#84CC16',
      isBottle: true,
    },
    'calm-tincture': {
      bg: 'from-[#F4F2EA] to-[#E5DFD0]',
      pouchBg: 'from-[#92400E] to-[#451A03]',
      accent: '#FDE68A',
      brand: 'ERTH WELLNESS',
      title: 'DAILY BALANCE',
      flavor: '1500MG TINCTURE',
      gummyColor: '#FBBF24',
      isBottle: true,
    },
    'sleep-drops': {
      bg: 'from-[#F1EEF8] to-[#DFD9F0]',
      pouchBg: 'from-[#3B1D5E] to-[#1E0B36]',
      accent: '#E9D5FF',
      brand: 'ERTH WELLNESS',
      title: 'SLEEP AID DROPS',
      flavor: '750MG CBD + 250MG CBN',
      gummyColor: '#A855F7',
      isBottle: true,
    },
    'chill-delta': {
      bg: 'from-[#F1EEF8] to-[#DFD9F0]',
      pouchBg: 'from-[#4C1D95] to-[#2E1065]',
      accent: '#DDD6FE',
      brand: 'ERTH WELLNESS',
      title: 'EVENING UNWIND',
      flavor: 'PASSIONBERRY',
      gummyColor: '#A78BFA',
    },
    'pets-tincture': {
      bg: 'from-[#E9F6F7] to-[#D2ECEF]',
      pouchBg: 'from-[#0E7490] to-[#155E75]',
      accent: '#FFFFFF',
      brand: 'DAILY PET CO.',
      title: 'HEMP OIL DROPS',
      flavor: '600MG NATURAL',
      gummyColor: '#22D3EE',
      isBottle: true,
    },
    'pets-salmon': {
      bg: 'from-[#FFF1EB] to-[#FFE0D3]',
      pouchBg: 'from-[#0284C7] to-[#0369A1]',
      accent: '#FDBA74',
      brand: 'DAILY PET CO.',
      title: 'SALMON CHEWS',
      flavor: 'SKIN & COAT',
      gummyColor: '#FB923C',
    },
    'pets-joint': {
      bg: 'from-[#EEF7F2] to-[#D8ECE1]',
      pouchBg: 'from-[#0F766E] to-[#115E59]',
      accent: '#9FE800',
      brand: 'DAILY PET CO.',
      title: 'HIP & JOINT',
      flavor: 'SENIOR CARE',
      gummyColor: '#A3E635',
    },
    // Chocolate bars
    'choc-milk': {
      bg: 'from-[#FBF9F6] to-[#F1ECE2]',
      pouchBg: 'from-[#1E3A5F] to-[#0F233D]',
      accent: '#D97706',
      brand: 'ROAD TRIP',
      title: 'Desert Stardust',
      flavor: 'MILK CHOCOLATE',
      gummyColor: '#78350F',
      isChocolate: true,
    },
    'choc-orange': {
      bg: 'from-[#FFF7ED] to-[#FFEDD5]',
      pouchBg: 'from-[#1E3A5F] to-[#0F233D]',
      accent: '#F97316',
      brand: 'ROAD TRIP',
      title: 'Desert Stardust',
      flavor: 'DARK CHOCOLATE ORANGE',
      gummyColor: '#EA580C',
      isChocolate: true,
    },
    'choc-strawberry': {
      bg: 'from-[#FFF1F2] to-[#FFE4E6]',
      pouchBg: 'from-[#1E3A5F] to-[#0F233D]',
      accent: '#FB7185',
      brand: 'ROAD TRIP',
      title: 'Desert Stardust',
      flavor: 'STRAWBERRY CRUNCH',
      gummyColor: '#F43F5E',
      isChocolate: true,
    },
    // Arthridiol & Erth Topicals
    'topical-stick': {
      bg: 'from-[#FFFBEB] to-[#FEF3C7]',
      pouchBg: 'from-[#F59E0B] to-[#D97706]',
      accent: '#FFFFFF',
      brand: 'ARTHRIDIOL',
      title: 'TOPICAL STICK',
      flavor: '3000MG',
      gummyColor: '#F59E0B',
      isTopical: true,
      topicalColor: '#F59E0B',
    },
    'topical-gel': {
      bg: 'from-[#FEF2F2] to-[#FEE2E2]',
      pouchBg: 'from-[#DC2626] to-[#991B1B]',
      accent: '#FFFFFF',
      brand: 'ARTHRIDIOL',
      title: 'MUSCLE GEL',
      flavor: '3000MG CBD',
      gummyColor: '#DC2626',
      isTopical: true,
      topicalColor: '#DC2626',
    },
    'topical-spa-oil': {
      bg: 'from-[#EFF6FF] to-[#DBEAFE]',
      pouchBg: 'from-[#2563EB] to-[#1D4ED8]',
      accent: '#FFFFFF',
      brand: 'ERTH WELLNESS',
      title: 'MASSAGE OIL',
      flavor: '1500MG SPA',
      gummyColor: '#3B82F6',
      isBottle: true,
    },
    'topical-massage-oil': {
      bg: 'from-[#EEF2FF] to-[#E0E7FF]',
      pouchBg: 'from-[#1D4ED8] to-[#1E3A8A]',
      accent: '#FFFFFF',
      brand: 'ARTHRIDIOL',
      title: 'MASSAGE OIL',
      flavor: '3000MG',
      gummyColor: '#2563EB',
      isTopical: true,
      topicalColor: '#1D4ED8',
    },
    // Sample Packs & Stardust variants
    'sample-stardust': {
      bg: 'from-[#EFF6FF] to-[#DBEAFE]',
      pouchBg: 'from-[#1D4ED8] to-[#0F295C]',
      accent: '#60A5FA',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: '2-PIECE SAMPLE',
      gummyColor: '#3B82F6',
    },
    'sample-pet-calm': {
      bg: 'from-[#F0F9FF] to-[#E0F2FE]',
      pouchBg: 'from-[#0284C7] to-[#0369A1]',
      accent: '#BAE6FD',
      brand: 'DAILY PET CO.',
      title: 'CALMING CHEWS',
      flavor: '5-PIECE SAMPLE',
      gummyColor: '#38BDF8',
    },
    'sample-pet-joint': {
      bg: 'from-[#ECFDF5] to-[#D1FAE5]',
      pouchBg: 'from-[#0D9488] to-[#0F766E]',
      accent: '#9FE800',
      brand: 'DAILY PET CO.',
      title: 'HIP & JOINT',
      flavor: '5-PIECE SAMPLE',
      gummyColor: '#14B8A6',
    },
    'sample-stress-orange': {
      bg: 'from-[#FFF7ED] to-[#FFEDD5]',
      pouchBg: 'from-[#EA580C] to-[#C2410C]',
      accent: '#FED7AA',
      brand: 'ERTH WELLNESS',
      title: 'STRESS GUMMIES',
      flavor: '100MG SAMPLE',
      gummyColor: '#FB923C',
    },
    'sample-sleep-cbn': {
      bg: 'from-[#F5F3FF] to-[#EDE9FE]',
      pouchBg: 'from-[#4C1D95] to-[#2E1065]',
      accent: '#DDD6FE',
      brand: 'ERTH WELLNESS',
      title: 'SLEEP CBN',
      flavor: '40MG SAMPLE',
      gummyColor: '#7C3AED',
    },
    'motel-cherry': {
      bg: 'from-[#FDF2F8] to-[#FCE7F3]',
      pouchBg: 'from-[#9D174D] to-[#500724]',
      accent: '#FBCFE8',
      brand: 'MOTEL MAGIC',
      title: 'MUSHROOM GUMMIES',
      flavor: 'BLACK CHERRY',
      gummyColor: '#BE185D',
    },
    'motel-peach': {
      bg: 'from-[#FFF7ED] to-[#FFEDD5]',
      pouchBg: 'from-[#EA580C] to-[#9A3412]',
      accent: '#FED7AA',
      brand: 'MOTEL MAGIC',
      title: 'MUSHROOM GUMMIES',
      flavor: 'JUICY PEACH',
      gummyColor: '#FB923C',
    },
    'stardust-blue': {
      bg: 'from-[#EFF6FF] to-[#DBEAFE]',
      pouchBg: 'from-[#1D4ED8] to-[#1E3A8A]',
      accent: '#93C5FD',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'BLUE RASPBERRY',
      gummyColor: '#3B82F6',
    },
    'stardust-pineapple': {
      bg: 'from-[#FEFCE8] to-[#FEF08A]',
      pouchBg: 'from-[#CA8A04] to-[#854D0E]',
      accent: '#FEF08A',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'PINEAPPLE',
      gummyColor: '#EAB308',
    },
    'stardust-strawberry': {
      bg: 'from-[#FFF1F2] to-[#FFE4E6]',
      pouchBg: 'from-[#E11D48] to-[#9F1239]',
      accent: '#FECDD3',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'STRAWBERRY',
      gummyColor: '#F43F5E',
    },
    'stardust-greenapple': {
      bg: 'from-[#F7FEE7] to-[#ECFCCB]',
      pouchBg: 'from-[#4D7C0F] to-[#365314]',
      accent: '#BEF264',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'GREEN APPLE',
      gummyColor: '#84CC16',
    },
    'stardust-rocketpop': {
      bg: 'from-[#EFF6FF] to-[#FFE4E6]',
      pouchBg: 'from-[#2563EB] to-[#DC2626]',
      accent: '#FFFFFF',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'ROCKET POP',
      gummyColor: '#2563EB',
    },
    'stardust-sunset': {
      bg: 'from-[#FFF7ED] to-[#FFE4E6]',
      pouchBg: 'from-[#EA580C] to-[#BE123C]',
      accent: '#FDBA74',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'SUNSET PUNCH',
      gummyColor: '#F97316',
    },
    'stardust-watermelon': {
      bg: 'from-[#FFF1F2] to-[#DCFCE7]',
      pouchBg: 'from-[#16A34A] to-[#DC2626]',
      accent: '#FFFFFF',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'WATERMELON',
      gummyColor: '#EF4444',
    },
    'stardust-cottoncandy': {
      bg: 'from-[#FDF4FF] to-[#E0F2FE]',
      pouchBg: 'from-[#9333EA] to-[#0284C7]',
      accent: '#F5D0FE',
      brand: 'ROAD TRIP',
      title: 'DESERT STARDUST',
      flavor: 'COTTON CANDY',
      gummyColor: '#38BDF8',
    },
  };

  const cfg = configs[visualKey] ?? configs['road-trip-orange'];

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${cfg.bg} flex items-center justify-center relative overflow-hidden p-5`}
    >
      <div className="absolute bottom-4 w-36 h-3.5 rounded-full bg-black/10 blur-md" />

      {cfg.isChocolate ? (
        <div className="relative flex items-center gap-2">
          <div
            className={`w-40 h-28 rounded-lg bg-gradient-to-r ${cfg.pouchBg} shadow-xl border border-white/20 p-3 flex flex-col justify-between relative overflow-hidden`}
          >
            <div className="text-[8px] font-bold tracking-widest uppercase text-white/75">
              {cfg.brand}
            </div>
            <div>
              <div className="font-serif font-extrabold text-sm text-white leading-tight">
                {cfg.title}
              </div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-amber-300 mt-0.5">
                MUSHROOM CHOCOLATE
              </div>
            </div>
            <div className="text-[8px] font-bold uppercase bg-white/90 text-[#0F233D] px-2 py-0.5 rounded-sm self-start">
              {cfg.flavor}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1 -ml-4 rotate-6">
            <div className="w-6 h-6 rounded-sm shadow-md" style={{ backgroundColor: cfg.gummyColor }} />
            <div className="w-6 h-6 rounded-sm shadow-md" style={{ backgroundColor: cfg.gummyColor }} />
            <div className="w-6 h-6 rounded-sm shadow-md" style={{ backgroundColor: cfg.gummyColor }} />
            <div className="w-6 h-6 rounded-sm shadow-md" style={{ backgroundColor: cfg.gummyColor }} />
          </div>
        </div>
      ) : cfg.isTopical ? (
        <div className="relative flex items-end gap-2">
          <div className="w-24 h-36 rounded-lg bg-white shadow-xl border border-black/10 flex flex-col justify-between p-2.5">
            <div
              className="w-full h-3 rounded-sm"
              style={{ backgroundColor: cfg.topicalColor }}
            />
            <div className="text-center">
              <div className="text-[8px] font-bold tracking-widest text-black/60">{cfg.brand}</div>
              <div className="text-xs font-extrabold text-black mt-1 leading-tight">{cfg.title}</div>
            </div>
            <div
              className="text-[9px] font-extrabold text-white text-center py-1 rounded"
              style={{ backgroundColor: cfg.topicalColor }}
            >
              {cfg.flavor}
            </div>
          </div>
        </div>
      ) : cfg.isBottle ? (
        <div className="relative flex flex-col items-center">
          <div className="w-7 h-5 bg-[#1C1917] rounded-t-md" />
          <div
            className={`w-28 h-36 rounded-2xl bg-gradient-to-b ${cfg.pouchBg} shadow-xl border border-white/20 flex flex-col items-center justify-center p-3 text-center`}
          >
            <span className="text-[8px] font-bold tracking-widest uppercase text-white/80">
              {cfg.brand}
            </span>
            <span className="font-serif font-bold text-xs text-white mt-2 leading-tight">
              {cfg.title}
            </span>
            <span
              className="mt-2 text-[9px] font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: cfg.accent, color: '#0B1F14' }}
            >
              {cfg.flavor}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative flex items-end justify-center">
          <div
            className={`w-36 h-44 rounded-t-xl rounded-b-lg bg-gradient-to-b ${cfg.pouchBg} shadow-xl border border-black/10 flex flex-col items-center justify-between p-3.5 text-center relative`}
          >
            <div className="w-full h-1.5 border-b border-black/15" />

            {cfg.isSmiley ? (
              <div className="my-auto flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#18181B] flex items-center justify-center shadow-md">
                  <svg viewBox="0 0 64 64" className="w-14 h-14">
                    <circle cx="32" cy="32" r="26" fill="#FFE135" />
                    <circle cx="22" cy="25" r="3.5" fill="#18181B" />
                    <circle cx="42" cy="25" r="3.5" fill="#18181B" />
                    <path
                      d="M19 36 C23 45, 41 45, 45 36"
                      fill="none"
                      stroke="#18181B"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="mt-2 font-black text-[11px] tracking-tight text-[#18181B]">
                  {cfg.title}
                </span>
                <span className="text-[8px] font-bold text-[#18181B]/75">{cfg.flavor}</span>
              </div>
            ) : (
              <div className="my-auto flex flex-col items-center">
                <span className="font-serif font-extrabold text-sm tracking-tight text-white drop-shadow-sm leading-tight">
                  {cfg.brand}
                </span>
                <div className="w-10 h-0.5 bg-white/60 my-1.5" />
                <span className="text-[10px] font-extrabold tracking-wide text-white/95 leading-snug">
                  {cfg.title}
                </span>
                <span className="mt-2 text-[8px] font-bold tracking-widest uppercase text-white/90 border border-white/40 px-2 py-0.5 rounded">
                  {cfg.flavor}
                </span>
              </div>
            )}

            <span className="text-[7px] font-bold uppercase tracking-wider text-black/60 bg-white/80 px-2 py-0.5 rounded-sm">
              Lab Tested · USA
            </span>
          </div>

          <div className="flex gap-1 -ml-3 mb-1">
            <div
              className="w-5 h-5 rounded-md shadow-md rotate-12 border border-white/40"
              style={{ backgroundColor: cfg.gummyColor }}
            />
            <div
              className="w-5 h-5 rounded-md shadow-md -rotate-6 border border-white/40"
              style={{ backgroundColor: cfg.gummyColor }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
