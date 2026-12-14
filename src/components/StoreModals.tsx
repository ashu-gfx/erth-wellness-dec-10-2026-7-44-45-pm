import React, { useMemo, useState } from 'react';
import { Check, MessageCircle, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { COLLECTION_PRODUCTS, PRODUCTS, ProductItem, US_STATES } from '../data/storeData';
import { ProductVisual } from './ProductVisual';
import { AddToCartPayload } from './ProductCard';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (payload: AddToCartPayload) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onAddToCart }) => {
  const [query, setQuery] = useState('');

  const allSearchable = useMemo(() => {
    const map = new Map<string, ProductItem>();
    [...PRODUCTS, ...COLLECTION_PRODUCTS].forEach((p) => {
      if (!map.has(p.name)) map.set(p.name, p);
    });
    return Array.from(map.values());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSearchable.slice(0, 6);
    return allSearchable.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryTab.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.productType && p.productType.toLowerCase().includes(q)) ||
        p.effects.some((e) => e.toLowerCase().includes(q))
    );
  }, [query, allSearchable]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
      <div className="relative z-10 w-full max-w-2xl bg-[#FBF7EE] rounded-2xl shadow-2xl border border-[#E2DAC7] overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#EAE3D2]">
          <Search className="w-5 h-5 text-[#495149]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gummies, Lion's Mane, Road Trip, Sleep, Pets..."
            className="flex-1 bg-transparent text-sm text-[#141814] placeholder:text-[#8E8B82] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full hover:bg-[#F3EFE6] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-[#666A66] py-8">
              No products found matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#EAE3D2]"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#F3EFE6]">
                    <ProductVisual visualKey={item.visualKey} alt={item.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-[#181B18] line-clamp-2">
                      {item.name}
                    </h4>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0B1F14] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart({
                            product: item,
                            purchaseType: 'one-time',
                            frequency: 'One Time',
                            unitPrice: item.price,
                          });
                          onClose();
                        }}
                        className="px-3 py-1 rounded-full bg-[#0B1F14] text-[#9FE800] text-[10px] font-bold uppercase tracking-wider hover:bg-[#173A26] cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const BaseModal: React.FC<InfoModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
      <div className="relative z-10 w-full max-w-md bg-[#FBF7EE] rounded-2xl shadow-2xl border border-[#E2DAC7] p-6 text-[#141814]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif font-bold text-xl text-[#0B1F14]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full hover:bg-[#EAE3D2] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setEmail('');
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={resetAndClose} title="Account Login">
      {submitted ? (
        <div className="text-center py-4 space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#9FE800] text-[#0B1F14] flex items-center justify-center mx-auto">
            <Check className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold">Magic login link sent to {email}</p>
          <p className="text-xs text-[#5E635E]">
            Manage subscriptions, skip deliveries, or track recent orders from your inbox link.
          </p>
          <button
            type="button"
            onClick={resetAndClose}
            className="mt-2 px-6 py-2.5 rounded-full bg-[#0B1F14] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-[#545954] leading-relaxed">
            Enter your account email to receive a one-click sign-in link for managing active
            subscriptions and order history.
          </p>
          <div>
            <label htmlFor="account-email" className="block text-xs font-semibold mb-1.5">
              Email Address
            </label>
            <input
              id="account-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4CCB8] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F14]/20"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#9FE800] hover:bg-[#8FD100] text-[#0B1F14] text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
          >
            Send Login Link
          </button>
        </form>
      )}
    </BaseModal>
  );
};

interface StateModalProps {
  isOpen: boolean;
  selectedState: string;
  onSelectState: (state: string) => void;
  onClose: () => void;
}

export const StateSelectorModal: React.FC<StateModalProps> = ({
  isOpen,
  selectedState,
  onSelectState,
  onClose,
}) => (
  <BaseModal isOpen={isOpen} onClose={onClose} title="Select Your Shipping State">
    <p className="text-xs text-[#545954] mb-4 leading-relaxed">
      Choose your US shipping state to confirm regional product availability and compliance.
    </p>
    <select
      value={selectedState}
      onChange={(e) => {
        onSelectState(e.target.value);
        onClose();
      }}
      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4CCB8] bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0B1F14]/20"
    >
      {US_STATES.map((st) => (
        <option key={st} value={st}>
          {st}
        </option>
      ))}
    </select>
  </BaseModal>
);

interface SampleBundlesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBundle: (product: ProductItem) => void;
}

export const SampleBundlesModal: React.FC<SampleBundlesModalProps> = ({
  isOpen,
  onClose,
  onAddBundle,
}) => {
  const sampleItems = PRODUCTS.slice(0, 3);
  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Sample Size Discovery Bundles">
      <div className="space-y-3">
        <p className="text-xs text-[#545954] leading-relaxed">
          Not sure where to start? Pick any curated favorite below to try with our 30-day money-back
          guarantee.
        </p>
        {sampleItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-[#E5DEC9]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                <ProductVisual visualKey={item.visualKey} alt={item.name} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#181B18] truncate">{item.name}</p>
                <p className="text-xs font-bold text-[#3B5BFF] tabular-nums">
                  ${item.price.toFixed(2)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddBundle(item);
                onClose();
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#9FE800] text-[#0B1F14] text-[10px] font-extrabold uppercase tracking-wider shrink-0 cursor-pointer hover:bg-[#8FD100]"
            >
              Add
            </button>
          </div>
        ))}
      </div>
    </BaseModal>
  );
};

export const SubscriptionDetailModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => (
  <BaseModal isOpen={isOpen} onClose={onClose} title="Subscribe & Save Perks">
    <ul className="space-y-3 text-xs text-[#373C37] leading-relaxed">
      <li className="flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-[#3B5BFF] shrink-0 mt-0.5" />
        <span>
          <strong>25% Off Every Order:</strong> Automatically applied on every recurring shipment
          with zero hidden fees.
        </span>
      </li>
      <li className="flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#3B5BFF] shrink-0 mt-0.5" />
        <span>
          <strong>Free Shipping Always:</strong> Every subscription delivery ships free via USPS or
          UPS directly in discreet packaging.
        </span>
      </li>
      <li className="flex items-start gap-2.5">
        <MessageCircle className="w-4 h-4 text-[#3B5BFF] shrink-0 mt-0.5" />
        <span>
          <strong>Full Flexibility:</strong> Swap flavors, skip a month, change frequency, or cancel
          anytime in one click.
        </span>
      </li>
    </ul>
    <button
      type="button"
      onClick={onClose}
      className="mt-5 w-full py-2.5 rounded-full bg-[#0B1F14] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
    >
      Got It
    </button>
  </BaseModal>
);
