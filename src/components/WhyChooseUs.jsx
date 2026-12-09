import { Flower2, HeartHandshake, Gift } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Flower2,
    title: 'Thoughtful Craftsmanship',
    description:
      'Every fold, ribbon, and stem is arranged neatly by hand.',
  },
  {
    icon: HeartHandshake,
    title: 'Flexible to Your Budget',
    description:
      'Custom designs tailored to match your budget without compromising beauty.',
  },
  {
    icon: Gift,
    title: 'Meaningful Gifting',
    description:
      'Ideal for graduations, birthdays, anniversaries, and sweet surprises.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-block rounded-full border border-[#9E9B5B]/60 bg-[#FAF5EE] px-4 py-1 text-xs font-semibold tracking-wider text-[#9E9B5B] uppercase">
            Our Promise
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#5C4534] sm:text-4xl">
            Why Choose A Little Bouquet
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#9E9B5B]/35 bg-[#FFFDF9] p-7 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#F2B5C4] hover:shadow-md"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#9E9B5B]/40 bg-[#FAF5EE] text-[#5C4534]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-[#5C4534]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C4534]/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
