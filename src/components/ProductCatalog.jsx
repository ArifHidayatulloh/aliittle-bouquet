import { useState } from 'react';
import { MessageCircle, Eye } from 'lucide-react';
import { BOUQUETS, CATEGORIES, getBouquetWhatsAppUrl } from '../data/bouquets';

export default function ProductCatalog({ onPreviewImage }) {
  const [activeCategory, setActiveCategory] = useState('All Bouquets');

  const filteredBouquets =
    activeCategory === 'All Bouquets'
      ? BOUQUETS
      : BOUQUETS.filter((item) => item.category === activeCategory);

  return (
    <section id="catalog" className="bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-block rounded-full border border-[#9E9B5B]/60 bg-[#FAF5EE] px-4 py-1 text-xs font-semibold tracking-wider text-[#9E9B5B] uppercase">
            Handcrafted With Love
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#5C4534] sm:text-4xl">
            Our Curated Bouquet Collection
          </h2>
          <p className="text-sm leading-relaxed text-[#5C4534]/80 sm:text-base">
            Browse our signature creations—from fresh rustic blooms to custom
            money and graduation bouquets. Tap any style to inquire via
            Instagram or WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Bouquet categories"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#5C4534] text-white shadow-sm'
                    : 'border border-[#9E9B5B]/40 bg-[#FAF5EE] text-[#5C4534] hover:border-[#5C4534] hover:bg-[#F7D1DA]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 4-Column Product Grid (Strictly NO Prices) */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredBouquets.map((bouquet) => (
            <article
              key={bouquet.id}
              className="group flex flex-col justify-between rounded-[1.75rem] border-2 border-[#9E9B5B]/60 bg-[#FAF5EE] p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2B5C4] hover:shadow-md"
            >
              <div>
                {/* Arched / Rounded Double-Bordered Studio Photo Frame */}
                <button
                  type="button"
                  onClick={() =>
                    onPreviewImage({
                      src: bouquet.image,
                      title: bouquet.name,
                      subtitle: bouquet.category,
                    })
                  }
                  className="relative block w-full overflow-hidden rounded-t-[1.5rem] rounded-b-xl border-2 border-[#F2B5C4] bg-[#161412] focus:outline-none"
                  aria-label={`Inspect ${bouquet.name}`}
                >
                  <img
                    src={bouquet.image}
                    alt={bouquet.name}
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#FAF5EE]/90 px-2.5 py-1 text-[11px] font-semibold text-[#5C4534] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Eye className="h-3 w-3" />
                    Preview
                  </span>
                </button>

                {/* Category Pill & Details */}
                <div className="mt-4 px-1">
                  <span className="inline-block rounded-full bg-[#F7D1DA]/80 px-3 py-0.5 text-[11px] font-semibold text-[#5C4534]">
                    {bouquet.category}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#5C4534]">
                    {bouquet.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C4534]/75">
                    {bouquet.description}
                  </p>
                </div>
              </div>

              {/* Smart Bouquet Inquiry CTA */}
              <div className="mt-5 px-1 pt-2 border-t border-[#9E9B5B]/20">
                <a
                  href={getBouquetWhatsAppUrl(bouquet.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5C4534]/30 bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#5C4534] transition-colors hover:bg-[#5C4534] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Inquire This Bouquet</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
