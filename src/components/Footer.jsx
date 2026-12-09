import { Instagram, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/bouquets';

export default function Footer() {
  return (
    <footer className="bg-[#5C4534] text-[#FAF5EE]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
            <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#F2B5C4] bg-[#FFFDF9] p-0.5">
              <img
                src="/images/logo.jpeg"
                alt="A Little Bouquet Logo"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#FAF5EE]">
                {BRAND.name}
              </p>
              <p className="mt-0.5 text-sm text-[#FAF5EE]/80">
                {BRAND.tagline} {BRAND.subTagline}
              </p>
            </div>
          </div>

          {/* Contact Links */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF5EE]/90 transition-colors hover:text-[#F7D1DA]"
            >
              <Instagram className="h-4 w-4" />
              <span>{BRAND.instagramHandle}</span>
            </a>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF5EE]/90 transition-colors hover:text-[#F7D1DA]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp: {BRAND.whatsappNumber}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#FAF5EE]/15 pt-6 text-center text-xs text-[#FAF5EE]/65">
          © {new Date().getFullYear()} {BRAND.name}. {BRAND.motto}.
        </div>
      </div>
    </footer>
  );
}
