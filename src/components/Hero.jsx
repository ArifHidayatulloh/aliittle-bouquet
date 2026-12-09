import { Sparkles } from 'lucide-react';
import { BRAND } from '../data/bouquets';
import DualCtaButtons from './DualCtaButtons';

export default function Hero({ onPreviewImage }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-pinstripe py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#9E9B5B] bg-[#F7D1DA]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#5C4534] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#9E9B5B]" />
            <span>{BRAND.motto}</span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-[1.15] tracking-tight text-[#5C4534] sm:text-5xl lg:text-6xl">
            {BRAND.name} —{' '}
            <span className="italic font-semibold text-[#7A5F4B]">
              {BRAND.tagline}
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#5C4534]/85 sm:text-lg">
            {BRAND.subTagline} Handcrafted floral, money, and graduation
            bouquets tailored to celebrate every special person and milestone.
          </p>

          <DualCtaButtons className="pt-2" />
        </div>

        {/* Right Column: Scalloped Vintage Showcase */}
        <div className="lg:col-span-5 flex justify-center">
          <button
            type="button"
            onClick={() =>
              onPreviewImage({
                src: '/images/foto produk 3.png',
                title: 'Rustic Sunshine & Lilies',
                subtitle: 'Signature Fresh Flower Bouquet',
              })
            }
            className="group relative w-full max-w-sm rounded-[2rem] bg-[#FFFDF9] p-4 scallop-frame transition-transform duration-300 hover:-translate-y-1 focus:outline-none"
            aria-label="Preview Rustic Sunshine & Lilies bouquet"
          >
            <div className="overflow-hidden rounded-[1.5rem] border border-[#F2B5C4] bg-[#161412]">
              <img
                src="/images/foto produk 3.png"
                alt="Rustic Sunshine & Lilies Bouquet"
                className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 text-left">
              <div>
                <p className="font-serif text-base font-semibold text-[#5C4534]">
                  Rustic Sunshine &amp; Lilies
                </p>
                <p className="text-xs text-[#9E9B5B] font-medium">
                  Fresh Flowers Collection
                </p>
              </div>
              <span className="rounded-full bg-[#F7D1DA] px-3 py-1 text-[11px] font-semibold text-[#5C4534]">
                Tap to Zoom
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
