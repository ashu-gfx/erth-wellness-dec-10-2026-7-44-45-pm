import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ProductItem } from '../data/storeData';
import { ProductVisual } from './ProductVisual';

export interface CartEntry {
  key: string;
  product: ProductItem;
  purchaseType: 'one-time' | 'subscribe';
  frequency: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const hasSubscription = items.some((item) => item.purchaseType === 'subscribe');
  const freeShippingThreshold = 59;
  const qualifiesFreeShipping = hasSubscription || subtotal >= freeShippingThreshold;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
      />

      <aside className="relative w-full max-w-md bg-[#FBF7EE] text-[#141814] h-full flex flex-col shadow-2xl z-10">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5DEC9] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0B1F14]" />
            <h2 className="font-serif font-bold text-lg text-[#0B1F14]">Your Wellness Bag</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full hover:bg-[#F3EFE6] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shipping Status Bar */}
        {!orderConfirmed && (
          <div className="px-6 py-3 bg-[#0B1F14] text-white text-xs">
            {qualifiesFreeShipping ? (
              <p className="font-semibold text-[#9FE800]">
                You unlocked FREE discreet ground shipping!
              </p>
            ) : (
              <p>
                Add{' '}
                <span className="font-bold text-[#9FE800] tabular-nums">
                  ${remainingForFree.toFixed(2)}
                </span>{' '}
                more for free shipping (or choose Subscribe &amp; Save).
              </p>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderConfirmed ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#9FE800] text-[#0B1F14] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#0B1F14]">
                Order #EW-4829 Confirmed
              </h3>
              <p className="mt-2 text-sm text-[#4F544F] max-w-xs">
                Thank you for choosing Erth Wellness. Your discreet shipment is being prepared and
                tracking details will arrive shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-7 py-3 rounded-full bg-[#0B1F14] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#173A26] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-[#A7A192] mb-3" />
              <p className="font-semibold text-base text-[#1E221E]">Your cart is empty</p>
              <p className="mt-1 text-xs text-[#646964] max-w-xs">
                Explore our lab-tested gummies, functional mushrooms, hydration, and pet wellness
                formulas.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3.5 bg-white p-3.5 rounded-xl border border-[#EAE4D3]"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#F3EFE6]">
                    <ProductVisual visualKey={item.product.visualKey} alt={item.product.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-semibold text-[#181B18] line-clamp-2">
                        {item.product.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label="Remove item"
                        className="text-[#78746A] hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-[#3B5BFF]">
                      {item.purchaseType === 'subscribe'
                        ? `Subscribe & Save · ${item.frequency}`
                        : 'One-Time Purchase'}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#D8D2C3] rounded-full bg-[#FBF7EE]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center hover:text-[#0B1F14] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center hover:text-[#0B1F14] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#141814] tabular-nums">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!orderConfirmed && items.length > 0 && (
          <div className="px-6 py-5 bg-white border-t border-[#E5DEC9] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#565B56] font-medium">Subtotal</span>
              <span className="text-lg font-extrabold text-[#0B1F14] tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-[11px] text-[#6B706B]">
              30-Day Money-Back Guarantee · Discreet Packaging Included
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-[#9FE800] hover:bg-[#8FD100] text-[#0B1F14] text-xs font-extrabold tracking-[0.08em] uppercase transition-colors cursor-pointer shadow-sm"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
