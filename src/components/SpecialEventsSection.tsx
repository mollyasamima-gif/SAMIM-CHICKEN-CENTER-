import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_TYPES,
  IMAGES,
  buildWhatsAppUrl,
} from '../data/businessData';
import { SmartImage } from './SmartImage';

export function SpecialEventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<string>(EVENT_TYPES[0]);

  const eventWhatsappMessage = `নমস্কার, আমি SAMIM CHICKEN CENTER থেকে ${selectedEvent} অনুষ্ঠানের জন্য মুরগি সরবরাহ সম্পর্কে আলোচনা করতে চাই।`;

  return (
    <section id="special-events" className="relative overflow-hidden bg-[#052419] py-20 sm:py-28">
      {/* Full-bleed Catering Backdrop with Measured Scrim */}
      <div aria-hidden="true" className="absolute inset-0">
        <SmartImage
          src={IMAGES.weddingCatering}
          alt="অনুষ্ঠান বাড়ি ও বিয়ে বাড়ির ভোজের আয়োজন"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052419]/96 via-[#052419]/88 to-[#052419]/72" />
      </div>

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Narrative & Event Type Interactive Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold text-[#E5C16C]">
              অনুষ্ঠান বাড়ির জন্য বিশেষ পরিষেবা
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.18] text-white">
              আপনার বিশেষ অনুষ্ঠানে আমাদের মুরগি সরবরাহ
            </h2>
            <p className="mt-5 max-w-2xl text-base sm:text-[17px] leading-[1.8] text-white/85">
              বিয়ে বাড়ি, জন্মদিন, সামাজিক অনুষ্ঠান, ধর্মীয় অনুষ্ঠান কিংবা যেকোনো বড় আয়োজনের জন্য প্রয়োজনীয় মুরগি সরবরাহ করতে আমাদের সঙ্গে যোগাযোগ করুন। আপনার চাহিদা অনুযায়ী সরবরাহের বিষয়ে আলোচনা করুন।
            </p>

            {/* Interactive Event Selector (Functional Buttons) */}
            <div className="mt-7">
              <p className="text-xs font-medium text-[#E5C16C]/90 mb-3">
                আপনার অনুষ্ঠানের ধরন নির্বাচন করে সরাসরি WhatsApp-এ বার্তা পাঠান:
              </p>
              <div
                role="group"
                aria-label="অনুষ্ঠানের ধরন নির্বাচন করুন"
                className="flex flex-wrap gap-2"
              >
                {EVENT_TYPES.map((eventType) => {
                  const active = selectedEvent === eventType;
                  return (
                    <button
                      key={eventType}
                      type="button"
                      onClick={() => setSelectedEvent(eventType)}
                      aria-pressed={active}
                      className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C16C] ${
                        active
                          ? 'bg-[#C99B3B] text-[#052419] font-semibold'
                          : 'border border-white/20 bg-white/5 text-white/85 hover:border-[#E5C16C]/60 hover:bg-white/10'
                      }`}
                    >
                      {eventType}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Working Conversion Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(eventWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#22C55E] px-7 py-4 text-base font-bold text-[#042110] shadow-lg shadow-black/25 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#4ADE80] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp-এ যোগাযোগ করুন</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5C16C]/45 bg-white/5 px-6 py-4 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#E5C16C] hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#E5C16C] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Frosted Glass Event Assurance Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-emerald rounded-2xl p-7 sm:p-8 shadow-2xl shadow-black/30">
              <p className="text-xs font-semibold text-[#E5C16C]">
                অনুষ্ঠান সরবরাহের নিশ্চয়তা
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {selectedEvent} — বিশেষ প্রস্তুতি
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-white/80">
                আগে থেকে যোগাযোগ করে আপনার অতিথি সংখ্যা ও চাহিদা জানালে আমরা নির্দিষ্ট দিন ও সময়ে সম্পূর্ণ সুস্থ, বাছাইকৃত ও মানসম্মত মুরগি পৌঁছে দেওয়ার ব্যবস্থা করি।
              </p>

              <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/70">উপলব্ধ জাত</dt>
                  <dd className="font-semibold text-white text-right">
                    পোল্ট্রি, কক ও দেশি মুরগি
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3.5">
                  <dt className="text-white/70">সরবরাহের ধরন</dt>
                  <dd className="font-semibold text-white text-right">
                    চাহিদা ও পরিমাণ অনুযায়ী
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3.5">
                  <dt className="text-white/70">সরাসরি যোগাযোগ</dt>
                  <dd className="font-semibold text-[#E5C16C] tabular-nums text-right">
                    {BUSINESS_INFO.phoneDisplay}
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
