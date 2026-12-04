import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';

export function Footer() {
  return (
    <footer className="bg-[#041B12] text-white border-t border-[#C99B3B]/25">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Identity & Motto */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {BUSINESS_INFO.brandName}
            </a>
            <p className="mt-3 font-display text-lg font-medium text-[#E5C16C]">
              “{BUSINESS_INFO.footerMotto}”
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              পাইকারি, খুচরা, দোকান, হোটেল-রেস্টুরেন্ট এবং যেকোনো বড় অনুষ্ঠান বাড়িতে মানসম্মত পোল্ট্রি, কক ও দেশি মুরগি সরবরাহকারী বিশ্বস্ত প্রতিষ্ঠান।
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="font-display text-sm font-semibold text-[#E5C16C]">
              দ্রুত লিংক
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="hover:text-[#E5C16C] transition-colors">
                  হোমপেজ
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E5C16C] transition-colors">
                  আমাদের পরিষেবা
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#E5C16C] transition-colors">
                  আমাদের পণ্য
                </a>
              </li>
              <li>
                <a
                  href="#special-events"
                  className="hover:text-[#E5C16C] transition-colors"
                >
                  অনুষ্ঠান বাড়ির পরিষেবা
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E5C16C] transition-colors">
                  ছবি গ্যালারি
                </a>
              </li>
            </ul>
          </div>

          {/* Owner & Direct Contact */}
          <div className="md:col-span-4">
            <p className="font-display text-sm font-semibold text-[#E5C16C]">
              সরাসরি যোগাযোগ
            </p>
            <div className="mt-4 space-y-2.5 text-sm text-white/85">
              <p>
                <span className="text-white/60">মালিক: </span>
                <span className="font-semibold text-white">
                  {BUSINESS_INFO.ownerName}
                </span>
              </p>
              <p>
                <span className="text-white/60">মোবাইল: </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#E5C16C] tabular-nums hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C99B3B] px-4 py-2.5 text-xs font-bold text-[#052419] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C16C]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>কল করুন</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/15"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>{BUSINESS_INFO.copyright}</p>
          <p>
            মালিক: {BUSINESS_INFO.ownerName} · মোবাইল: {BUSINESS_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
