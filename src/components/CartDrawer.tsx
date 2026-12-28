import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildCartWhatsAppUrl,
  type CartItem,
  formatPrice,
  type Product,
} from '../data/storefront';
import { RibbonBow, WhatsAppIcon } from './Decorations';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  productsById: Record<string, Product>;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  productsById,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [giftNote, setGiftNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const enrichedItems = items
    .map((item) => {
      const product = productsById[item.productId];
      if (!product) return null;
      return {
        ...item,
        product,
      };
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const whatsappCheckoutUrl = buildCartWhatsAppUrl(
    enrichedItems.map((entry) => ({
      name: entry.product.name,
      variantLabel: entry.variantLabel,
      quantity: entry.quantity,
      unitPrice: entry.unitPrice,
    })),
    subtotal,
    giftNote
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close shopping bag"
        className="absolute inset-0 bg-[#3D212B]/35 backdrop-blur-xs cursor-default"
      />

      {/* Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-[#FFF8F0] h-full shadow-2xl flex flex-col animate-drawer-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#F8C8DC]/70 flex items-center justify-between bg-white/80">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C94C65]" />
            <h2 className="font-display text-2xl font-semibold text-[#3D212B]">
              Your Sweet Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#3D212B] hover:bg-[#FCE4EC] hover:text-[#C94C65] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Content */}
        {enrichedItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <RibbonBow className="w-16 h-10 mb-4" />
            <p className="font-display text-2xl text-[#3D212B]">
              Your bag is waiting for sweetness
            </p>
            <p className="mt-2 text-sm text-[#76525F] max-w-xs">
              Explore our handmade cakes, cupcakes, cookies, donuts, and luxury
              truffle boxes to build your dream order.
            </p>
            <a
              href="#shop"
              onClick={onClose}
              className="mt-6 px-6 py-3 rounded-full bg-[#C94C65] text-white text-sm font-semibold hover:bg-[#A9364E] transition-colors shadow-soft"
            >
              Browse Desserts
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {enrichedItems.map((entry) => (
                <div
                  key={entry.key}
                  className="bg-white rounded-2xl p-3 shadow-sm flex gap-3.5 items-center"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#FCE4EC] shrink-0">
                    <ProductImage
                      src={entry.product.image}
                      alt={entry.product.name}
                      objectPosition={entry.product.imagePosition}
                      zoom={entry.product.imageZoom}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#3D212B] leading-snug truncate">
                        {entry.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.key)}
                        aria-label={`Remove ${entry.product.name}`}
                        className="p-1 text-[#76525F] hover:text-[#C94C65] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#76525F] truncate mt-0.5">
                      {entry.variantLabel}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 bg-[#FFF8F0] border border-[#F8C8DC] rounded-full px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, -1)}
                          aria-label={`Decrease quantity of ${entry.product.name}`}
                          className="w-6 h-6 rounded-full inline-flex items-center justify-center text-[#3D212B] hover:bg-[#FCE4EC]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-semibold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, 1)}
                          aria-label={`Increase quantity of ${entry.product.name}`}
                          className="w-6 h-6 rounded-full inline-flex items-center justify-center text-[#3D212B] hover:bg-[#FCE4EC]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#C94C65] tabular-nums">
                        {formatPrice(entry.unitPrice * entry.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional Ribbon Gift Note */}
              <div className="pt-2">
                <label
                  htmlFor="gift-note"
                  className="block text-xs font-semibold text-[#3D212B] mb-2"
                >
                  Optional ribbon gift note
                </label>
                <textarea
                  id="gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a sweet message for your box..."
                  className="w-full rounded-2xl bg-white border border-[#F8C8DC] px-4 py-2.5 text-sm text-[#3D212B] placeholder:text-[#76525F]/65 focus:outline-none focus:border-[#C94C65] resize-none"
                />
              </div>
            </div>

            {/* Footer Totals & WhatsApp Order */}
            <div className="px-6 py-5 bg-white border-t border-[#F8C8DC]/70 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#76525F]">Estimated Subtotal</span>
                <span className="font-display text-2xl font-semibold text-[#3D212B] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#C94C65] text-white text-sm font-semibold hover:bg-[#A9364E] transition-colors shadow-soft"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order Bag on WhatsApp</span>
              </a>

              <div className="flex items-center justify-between text-xs text-[#76525F]">
                <span>Satin ribbon wrapping included</span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="underline hover:text-[#C94C65] transition-colors"
                >
                  Clear bag
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
