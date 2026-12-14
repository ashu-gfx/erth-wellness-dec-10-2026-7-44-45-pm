import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { ProductItem } from '../data/storeData';
import { ProductVisual } from './ProductVisual';

export interface AddToCartPayload {
  product: ProductItem;
  purchaseType: 'one-time' | 'subscribe';
  frequency: string;
  unitPrice: number;
}

interface ProductCardProps {
  product: ProductItem;
  onAddToCart: (payload: AddToCartPayload) => void;
  onOpenSubscriptionInfo: () => void;
}

const FREQUENCIES = ['Every 2 Weeks', 'Every 4 Weeks', 'Every 6 Weeks', 'Every 8 Weeks'];

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onOpenSubscriptionInfo,
}) => {
  const [purchaseType, setPurchaseType] = useState<'one-time' | 'subscribe'>('subscribe');
  const [frequency, setFrequency] = useState<string>('Every 2 Weeks');
  const [justAdded, setJustAdded] = useState(false);

  const subPrice = Number((product.price * (1 - product.subscriptionDiscount)).toFixed(2));

  const handleAdd = () => {
    onAddToCart({
      product,
      purchaseType,
      frequency: purchaseType === 'subscribe' ? frequency : 'One Time',
      unitPrice: purchaseType === 'subscribe' ? subPrice : product.price,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="product-card group flex flex-col justify-between bg-transparent">
      <div>
        {/* Product Photo Frame */}
        <div className="relative aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#F3EFE6] mb-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <ProductVisual visualKey={product.visualKey} alt={product.name} />
        </div>

        {/* Title & Base Price */}
        <h3 className="text-[13.5px] font-medium text-[#181B18] leading-[1.38] min-h-[56px]">
          {product.name}
        </h3>
        <div className="mt-1.5 text-[13px] font-semibold text-[#181B18] tabular-nums">
          ${product.price.toFixed(2)}
        </div>

        {/* Purchase Options Label */}
        <div className="mt-3 mb-2 text-[11px] font-medium text-[#525852]">Purchase Options</div>

        {/* Option 1: One Time Purchase */}
        <button
          type="button"
          onClick={() => setPurchaseType('one-time')}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer mb-2 ${
            purchaseType === 'one-time'
              ? 'border-[#3B5BFF] bg-white shadow-xs'
              : 'border-[#DCD7CA] bg-transparent hover:border-[#ABA595]'
          }`}
        >
          <span className="flex items-center gap-2 text-[11.5px] font-medium text-[#2A2F2A]">
            <span
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                purchaseType === 'one-time' ? 'border-[#3B5BFF]' : 'border-[#8D897E]'
              }`}
            >
              {purchaseType === 'one-time' && (
                <span className="w-2 h-2 rounded-full bg-[#3B5BFF]" />
              )}
            </span>
            One Time Purchase
          </span>
          <span className="text-[11.5px] font-semibold text-[#2A2F2A] tabular-nums">
            ${product.price.toFixed(2)}
          </span>
        </button>

        {/* Option 2: Subscribe & Save */}
        <div
          onClick={() => setPurchaseType('subscribe')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setPurchaseType('subscribe');
            }
          }}
          className={`w-full rounded-lg border p-3 transition-colors cursor-pointer ${
            purchaseType === 'subscribe'
              ? 'border-[#3B5BFF] bg-white/75'
              : 'border-[#DCD7CA] bg-transparent hover:border-[#ABA595]'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="flex items-center gap-2 text-[11.5px] font-semibold text-[#3B5BFF]">
              <span
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                  purchaseType === 'subscribe' ? 'border-[#3B5BFF]' : 'border-[#8D897E]'
                }`}
              >
                {purchaseType === 'subscribe' && (
                  <span className="w-2 h-2 rounded-full bg-[#3B5BFF]" />
                )}
              </span>
              Subscribe &amp; Save
            </span>
            <div className="text-right tabular-nums leading-tight">
              <div className="text-[11.5px] font-bold text-[#1C201C]">${subPrice.toFixed(2)}</div>
              <div className="text-[10.5px] text-[#78746A] line-through">
                ${product.price.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="mt-2.5">
            <label
              htmlFor={`freq-${product.id}`}
              className="block text-[9.5px] font-semibold tracking-[0.06em] uppercase text-[#3B5BFF] mb-1"
            >
              DELIVERY FREQUENCY
            </label>
            <select
              id={`freq-${product.id}`}
              value={frequency}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                setPurchaseType('subscribe');
                setFrequency(e.target.value);
              }}
              className="w-full rounded border border-[#3B5BFF]/60 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1F2421] focus:outline-none focus:ring-2 focus:ring-[#3B5BFF]/30"
            >
              {FREQUENCIES.map((freq) => (
                <option key={freq} value={freq}>
                  {freq}
                </option>
              ))}
            </select>
          </div>

          <ul className="mt-2.5 space-y-1 text-[10px] leading-[1.35] text-[#3B5BFF]">
            <li>- 25% Off Every Subscription Order</li>
            <li>- Pause or Skip in One Click</li>
            <li>- No Commitment. Cancel Anytime.</li>
            <li className="font-bold">- Free Shipping on All Subscriptions</li>
          </ul>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="mt-3">
        <button
          type="button"
          onClick={onOpenSubscriptionInfo}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#3B5BFF] hover:underline mb-2.5 cursor-pointer"
        >
          <Info className="w-3.5 h-3.5" />
          <span>Subscription detail</span>
        </button>

        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-2.5 px-4 rounded-full border text-[11px] font-bold tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
            justAdded
              ? 'bg-[#0B1F14] border-[#0B1F14] text-[#9FE800]'
              : 'bg-transparent border-[#4B4E46] text-[#1C201C] hover:bg-[#0B1F14] hover:border-[#0B1F14] hover:text-white'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              ADDED TO CART
            </>
          ) : (
            'ADD TO CART'
          )}
        </button>
      </div>
    </article>
  );
};
