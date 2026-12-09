import { BRAND } from '../data/bouquets';
import DualCtaButtons from './DualCtaButtons';

export default function FinalCta() {
  return (
    <section id="contact" className="bg-pinstripe py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border-2 border-[#5C4534]/25 bg-[#F7D1DA] p-8 text-center shadow-sm outline outline-2 outline-offset-4 outline-[#9E9B5B]/60 sm:p-12">
          <h2 className="font-serif text-3xl font-bold text-[#5C4534] sm:text-4xl">
            Ready to Send a Little Happiness?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C4534]/85 sm:text-base">
            {BRAND.subTagline} Reach out to us anytime to discuss your dream
            bouquet.
          </p>

          <DualCtaButtons centered className="mt-8" />
        </div>
      </div>
    </section>
  );
}
