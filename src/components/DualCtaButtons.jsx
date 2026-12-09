import { Instagram, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/bouquets';

export default function DualCtaButtons({ centered = false, className = '' }) {
  return (
    <div
      className={`flex flex-col sm:flex-row flex-wrap gap-3.5 ${
        centered ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <a
        href={BRAND.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#5C4534] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#493628] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#5C4534]/40"
      >
        <Instagram className="h-4 w-4 shrink-0" />
        <span>Order via {BRAND.instagramHandle}</span>
      </a>

      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#5C4534] bg-[#F5C6D0] px-6 py-3.5 text-sm font-semibold text-[#5C4534] shadow-sm transition-all duration-200 hover:bg-[#f0b4c1] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#5C4534]/30"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>Chat on WhatsApp ({BRAND.whatsappNumber})</span>
      </a>
    </div>
  );
}
