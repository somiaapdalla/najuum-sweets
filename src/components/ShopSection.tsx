import { Check, Plus, Search, X } from 'lucide-react';
import {
  buildProductWhatsAppUrl,
  CATEGORIES,
  type Category,
  formatPrice,
  type Product,
} from '../data/storefront';
import { OrnamentalDivider, WhatsAppIcon } from './Decorations';
import { ProductImage } from './ProductImage';

interface ShopSectionProps {
  products: Product[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  recentlyAddedId: string | null;
}

export function ShopSection({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onQuickAdd,
  onSelectProduct,
  recentlyAddedId,
}: ShopSectionProps) {
  return (
    <section id="shop" className="py-16 sm:py-22 bg-[#FFF8F0] scroll-mt-18">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <OrnamentalDivider />
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#3D212B] text-balance">
            Our Sweet Collection
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#76525F] leading-relaxed">
            Browse freshly baked cakes, cupcakes, cookies, donuts, chocolates,
            and curated dessert boxes ready to add to your bag or order directly
            on WhatsApp.
          </p>
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col gap-5 mb-10">
          <div className="max-w-md mx-auto w-full relative">
            <Search
              className="w-4 h-4 text-[#76525F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search strawberry cake, macarons, truffles..."
              aria-label="Search desserts"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#F8C8DC] text-sm text-[#3D212B] placeholder:text-[#76525F]/70 focus:outline-none focus:border-[#C94C65] transition-colors shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full inline-flex items-center justify-center text-[#76525F] hover:bg-[#FCE4EC] hover:text-[#C94C65] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter desserts by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C94C65] text-white shadow-soft'
                      : 'bg-white text-[#76525F] border border-[#F8C8DC]/90 hover:bg-[#FCE4EC] hover:text-[#3D212B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-card max-w-lg mx-auto">
            <p className="font-display text-2xl text-[#3D212B]">
              No sweet matches found
            </p>
            <p className="mt-2 text-sm text-[#76525F]">
              Try searching for a different flavor or explore all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('All');
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#C94C65] text-white text-sm font-medium hover:bg-[#A9364E] transition-colors"
            >
              Show All Sweets
            </button>
          </div>
        ) : (
          /* Uniform 3-Column Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              const defaultVariant = product.variants[0];
              const whatsappUrl = buildProductWhatsAppUrl(
                product.name,
                1,
                product.price + (defaultVariant?.priceDelta ?? 0),
                defaultVariant?.label
              );

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-[1.75rem] p-3.5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
                >
                  {/* Clickable Product Image */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full rounded-[1.25rem] overflow-hidden bg-[#FCE4EC]/70 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94C65]"
                    aria-label={`View details for ${product.name}`}
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.imagePosition}
                      zoom={product.imageZoom}
                      className="group-hover:scale-105"
                    />
                  </button>

                  {/* Product Metadata */}
                  <div className="pt-4 px-1.5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#76525F]">
                      <span className="truncate">
                        {product.category}
                        <span aria-hidden="true"> · </span>
                        {product.serving}
                      </span>
                      {product.tag && (
                        <span className="text-[#C94C65] font-medium whitespace-nowrap shrink-0">
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left font-display text-xl font-semibold text-[#3D212B] hover:text-[#C94C65] transition-colors leading-snug"
                      >
                        {product.name}
                      </button>
                      <span className="text-base font-semibold text-[#C94C65] tabular-nums whitespace-nowrap shrink-0">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-[#76525F] leading-relaxed line-clamp-2 flex-1">
                      {product.shortDescription}
                    </p>

                    {/* Action Row: Add to Cart + Prominent Order on WhatsApp */}
                    <div className="mt-5 pt-4 border-t border-[#FCE4EC] flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#DCC6F1] text-[#3D212B]'
                            : 'bg-[#FCE4EC] text-[#3D212B] hover:bg-[#F8C8DC]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 text-[#C94C65]" />
                            <span>Added to Bag</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-[#C94C65]" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#C94C65] text-white text-sm font-semibold hover:bg-[#A9364E] transition-colors duration-200 shadow-sm whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
