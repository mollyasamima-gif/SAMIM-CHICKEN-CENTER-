import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PRODUCTS,
  buildWhatsAppUrl,
  type ProductCategory,
} from '../data/businessData';
import { SmartImage } from './SmartImage';
import { TiltCard3D } from './TiltCard3D';

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'সব পণ্য' },
  { id: 'poultry', label: 'পোল্ট্রি মুরগি' },
  { id: 'traditional', label: 'কক ও দেশি' },
  { id: 'special', label: 'অন্যান্য সরবরাহ' },
];

export function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');

  const visibleProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  return (
    <section
      id="products"
      className="bg-[#F4F7F4] py-20 sm:py-28 border-y border-[#052419]/8"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#9F7520]">আমাদের পণ্য</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-tight text-[#052419]">
              মানসম্মত ও বাছাইকৃত সব ধরনের মুরগি
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3B544A]">
              আপনার দোকান, হোটেল কিংবা পারিবারিক অনুষ্ঠানের চাহিদা অনুযায়ী প্রতিটি মুরগি যত্নসহকারে বাছাই করে সরবরাহ করা হয়।
            </p>
          </div>

          {/* Functional Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="পণ্যের ধরন অনুযায়ী দেখুন"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 border border-[#052419]/10 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99B3B] ${
                    isActive
                      ? 'bg-[#052419] text-[#F5DE9F]'
                      : 'text-[#344E43] hover:bg-[#F4F7F4] hover:text-[#052419]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Hover Product Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard3D
                maxTilt={9}
                className="group h-full rounded-2xl bg-white border border-[#052419]/10 overflow-hidden transition-shadow duration-200 hover:border-[#C99B3B]/65 hover:shadow-[0_24px_48px_-20px_rgba(5,36,25,0.26)]"
              >
                <div className="flex h-full flex-col">
                  {/* Realistic HD Product Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#052419]">
                    <SmartImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#052419]/55 to-transparent"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-semibold text-[#9F7520]">
                        {product.categoryLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#052419]">
                        {product.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.7] text-[#3B544A]">
                        {product.summary}
                      </p>
                    </div>

                    {/* Direct Working Actions */}
                    <div className="mt-6 pt-4 border-t border-[#052419]/8 flex items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(product.whatsappQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#052419] px-3.5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0E4D36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99B3B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                        <span>WhatsApp-এ জানুন</span>
                      </a>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        aria-label={`${product.name} সম্পর্কে ফোন করুন`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#052419]/15 text-[#052419] shrink-0 transition-colors hover:border-[#C99B3B] hover:bg-[#C99B3B]/10"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
