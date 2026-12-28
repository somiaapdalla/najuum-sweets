import { Clock, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildProductWhatsAppUrl,
  formatPrice,
  type Product,
} from '../data/storefront';
import { StarMark, WhatsAppIcon } from './Decorations';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    variantLabel: string,
    unitPrice: number,
    quantity: number
  ) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedVariantIndex(0);
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const variant = product.variants[selectedVariantIndex] ?? product.variants[0];
  const unitPrice = product.price + (variant?.priceDelta ?? 0);
  const lineTotal = unitPrice * quantity;
  const whatsappUrl = buildProductWhatsAppUrl(
    product.name,
    quantity,
    unitPrice,
    variant?.label
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close product details"
        className="absolute inset-0 bg-[#3D212B]/35 backdrop-blur-xs cursor-default"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFF8F0] rounded-[2rem] shadow-2xl animate-modal-in">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 text-[#3D212B] hover:bg-[#FCE4EC] hover:text-[#C94C65] transition-colors inline-flex items-center justify-center shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Image */}
          <div className="md:col-span-6 p-4 sm:p-6 flex">
            <div className="w-full aspect-[4/3] md:aspect-auto md:min-h-[420px] rounded-[1.5rem] overflow-hidden bg-[#FCE4EC]">
              <ProductImage
                src={product.image}
                alt={product.name}
                objectPosition={product.imagePosition}
                zoom={product.imageZoom}
              />
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 px-6 pb-7 pt-2 md:py-8 md:pr-8 md:pl-2 flex flex-col">
            <div className="flex items-center gap-2 text-xs text-[#76525F]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.serving}</span>
              {product.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#C94C65] font-medium">
                    {product.tag}
                  </span>
                </>
              )}
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl font-semibold text-[#3D212B] leading-tight"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-2xl font-semibold text-[#C94C65] tabular-nums">
              {formatPrice(unitPrice)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#76525F]">
              {product.description}
            </p>

            {/* Ingredients & Prep */}
            <div className="mt-5 pt-4 border-t border-[#F8C8DC]/60 space-y-2.5 text-xs text-[#76525F]">
              <div className="flex items-start gap-2">
                <StarMark className="w-3.5 h-3.5 text-[#C94C65] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#3D212B] font-medium">
                    Key notes:{' '}
                  </strong>
                  {product.ingredients.join(', ')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C94C65] shrink-0" />
                <span>{product.prepTime}</span>
              </div>
            </div>

            {/* Variants */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#3D212B] mb-2.5">
                Choose your option
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((item, idx) => {
                  const active = idx === selectedVariantIndex;
                  const optionPrice = product.price + item.priceDelta;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setSelectedVariantIndex(idx)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        active
                          ? 'bg-[#C94C65] text-white shadow-sm'
                          : 'bg-white text-[#3D212B] border border-[#F8C8DC] hover:bg-[#FCE4EC]'
                      }`}
                    >
                      {item.label} · {formatPrice(optionPrice)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#3D212B]">
                Quantity
              </span>
              <div className="inline-flex items-center gap-3 bg-white border border-[#F8C8DC] rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#3D212B] hover:bg-[#FCE4EC] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-sm font-semibold tabular-nums text-[#3D212B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#3D212B] hover:bg-[#FCE4EC] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, variant.label, unitPrice, quantity);
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#FCE4EC] text-[#3D212B] text-sm font-semibold hover:bg-[#F8C8DC] transition-colors"
              >
                <ShoppingBag className="w-4 h-4 text-[#C94C65]" />
                <span>Add to Cart — {formatPrice(lineTotal)}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#C94C65] text-white text-sm font-semibold hover:bg-[#A9364E] transition-colors shadow-soft"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order on WhatsApp ({quantity})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
