import { BRAND } from '../data/bouquets';
import DualCtaButtons from './DualCtaButtons';

const STEPS = [
  {
    number: '1',
    title: 'Share Your Occasion & Budget',
    text: 'Tell us who it is for and the budget range you are comfortable with.',
  },
  {
    number: '2',
    title: 'Pick Colors, Flowers, or Money Style',
    text: 'Choose your favorite wrapping theme, blooms, or banknote arrangement.',
  },
  {
    number: '3',
    title: 'Handcrafted & Ready to Gift',
    text: 'We arrange every stem, fold, and ribbon neatly with love.',
  },
];

export default function CustomBudgetBanner({ onPreviewImage }) {
  return (
    <section id="custom-budget" className="bg-pinstripe py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] bg-[#FFFDF9] p-6 sm:p-10 lg:p-12 scallop-frame">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Poster Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  onPreviewImage({
                    src: '/images/poster.jpeg',
                    title: 'A Little Bouquet — Welcome Poster',
                    subtitle: BRAND.customBudgetHeadline,
                  })
                }
                className="group relative w-full max-w-xs overflow-hidden rounded-3xl border-2 border-[#F2B5C4] bg-[#FAF5EE] p-2 shadow-sm transition-transform duration-300 hover:-translate-y-1 focus:outline-none"
                aria-label="Preview A Little Bouquet welcome poster"
              >
                <img
                  src="/images/poster.jpeg"
                  alt="A Little Bouquet Custom Budget Poster"
                  className="w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            </div>

            {/* Right: Copy + 3 Steps + Dual CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block rounded-full border border-[#9E9B5B] bg-[#F7D1DA]/70 px-4 py-1 text-xs font-bold tracking-widest text-[#5C4534] uppercase">
                CUSTOM ORDER WELCOME
              </span>

              <h2 className="font-serif text-3xl font-bold leading-tight text-[#5C4534] sm:text-4xl">
                {BRAND.customBudgetHeadline}
              </h2>

              <p className="text-sm leading-relaxed text-[#5C4534]/85 sm:text-base">
                Want a specific flower color, banknote denomination, wrapping
                theme, or snack/doll add-on? Tell us your budget and occasion—we&apos;ll
                craft a personalized bouquet made with love, just for you ♡
              </p>

              {/* 3 Simple Steps */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 pt-2">
                {STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-[#F2B5C4] bg-[#FAF5EE] p-4"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#5C4534] text-xs font-bold text-white">
                      {step.number}
                    </span>
                    <h3 className="mt-2.5 font-serif text-sm font-bold text-[#5C4534]">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C4534]/75">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

              <DualCtaButtons className="pt-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
