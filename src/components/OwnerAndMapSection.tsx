import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  UserRound,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';

export function OwnerAndMapSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = BUSINESS_INFO.phoneDisplay;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const mapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=SAMIM+CHICKEN+CENTER';

  const locationRequestUrl = buildWhatsAppUrl(
    'নমস্কার, আমি SAMIM CHICKEN CENTER-এর দোকানের ঠিকানা ও Google Maps লোকেশন জানতে চাই।'
  );

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-2xl pb-12">
          <p className="text-sm font-semibold text-[#9F7520]">
            পরিচয় ও যোগাযোগ
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-tight text-[#052419]">
            মালিকের পরিচয় ও আমাদের অবস্থান
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3B544A]">
            সরাসরি মালিকের সঙ্গে কথা বলে আপনার দৈনন্দিন, পাইকারি কিংবা অনুষ্ঠান বাড়ির মুরগি সরবরাহের বিষয়ে নিশ্চিত হোন।
          </p>
        </div>

        {/* Two Equal-Height Executive Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Owner Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#052419] p-7 sm:p-9 text-white border border-[#C99B3B]/30">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#C99B3B]/15 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E5C16C]/40 bg-[#093827] text-[#E5C16C]">
                    <UserRound className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#E5C16C]">
                      মালিকের পরিচয়
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {BUSINESS_INFO.ownerName}
                    </h3>
                  </div>
                </div>

                <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-[15px]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <dt className="text-white/70">মালিক</dt>
                    <dd className="font-semibold text-white">
                      {BUSINESS_INFO.ownerName}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-t border-white/10 pt-4">
                    <dt className="text-white/70">প্রতিষ্ঠান</dt>
                    <dd className="font-semibold text-[#F5DE9F]">
                      {BUSINESS_INFO.brandName}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-t border-white/10 pt-4">
                    <dt className="text-white/70">ব্যবসার ধরন</dt>
                    <dd className="font-medium text-white">
                      {BUSINESS_INFO.businessType}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-t border-white/10 pt-4">
                    <dt className="text-white/70">যোগাযোগ</dt>
                    <dd className="flex items-center gap-3">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-display text-xl font-bold text-[#E5C16C] tabular-nums hover:underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/90 hover:border-[#E5C16C]/60 hover:text-[#E5C16C] transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                            <span>কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>কপি</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Direct Call & WhatsApp Buttons */}
              <div className="relative mt-8 pt-6 border-t border-white/15 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C99B3B] px-5 py-3.5 text-sm font-bold text-[#052419] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C16C]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>এখনই ফোন করুন</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
                  <span>WhatsApp করুন</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Google Maps Business Location Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#052419]/12 bg-[#F7F9F7] p-7 sm:p-9">
              <div>
                <p className="text-xs font-semibold text-[#9F7520]">
                  Google Maps-এ ব্যবসার অবস্থান
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#052419]">
                  আমাদের দোকানের ঠিকানা ও মানচিত্র
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3B544A]">
                  এখানে ব্যবসার সম্পূর্ণ ঠিকানা ও Google Maps-এর অবস্থান যুক্ত করার জন্য নির্দিষ্ট স্থান রাখা হয়েছে। তাৎক্ষণিক ঠিকানার জন্য নিচের বাটনে ক্লিক করে WhatsApp-এ লোকেশন নিন।
                </p>

                {/* Stylized Architectural Map Showcase Frame */}
                <div className="relative mt-6 h-56 w-full overflow-hidden rounded-xl border border-[#052419]/12 bg-[#E9F0EC]">
                  {/* Clean SVG Street Grid & Pin Graphic */}
                  <svg
                    viewBox="0 0 600 260"
                    className="h-full w-full"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <rect width="600" height="260" fill="#E6EFEA" />
                    <path
                      d="M0 60 H600 M0 135 H600 M0 205 H600 M110 0 V260 M250 0 V260 M390 0 V260 M510 0 V260"
                      stroke="#D2E1D8"
                      strokeWidth="2"
                    />
                    <path
                      d="M-20 190 Q170 155 300 130 T620 75"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M190 -10 Q245 120 300 130 T430 270"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="300"
                      cy="128"
                      r="44"
                      fill="#C99B3B"
                      fillOpacity="0.16"
                    />
                    <circle
                      cx="300"
                      cy="128"
                      r="22"
                      fill="#052419"
                      fillOpacity="0.12"
                    />
                  </svg>

                  {/* Center Location Pin & Label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#052419] text-[#E5C16C] shadow-lg shadow-[#052419]/25">
                      <MapPin className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="mt-2.5 rounded-lg bg-white/95 px-4 py-2 shadow-sm border border-[#052419]/10">
                      <p className="font-display text-sm font-bold text-[#052419]">
                        {BUSINESS_INFO.brandName}
                      </p>
                      <p className="text-xs text-[#4A6358]">
                        ঠিকানা এখানে যুক্ত করা যাবে (Google Maps)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Map & Location Request Actions */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#052419] px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0E4D36]"
                >
                  <MapPin className="h-4 w-4 text-[#E5C16C] shrink-0" aria-hidden="true" />
                  <span>Google Maps-এ দেখুন</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={locationRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#052419]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#052419] whitespace-nowrap shrink-0 transition-colors hover:border-[#C99B3B] hover:bg-[#C99B3B]/10"
                >
                  <MessageCircle className="h-4 w-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                  <span>WhatsApp-এ লোকেশন চান</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
