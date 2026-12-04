import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../data/businessData';

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Lead */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-[#9F7520]">
              কেন আমাদের বেছে নেবেন?
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.3vw,2.75rem)] font-bold leading-[1.2] text-[#052419]">
              “আপনার ব্যবসা এবং অনুষ্ঠানের প্রয়োজন বুঝেই আমরা মুরগি সরবরাহ করি।”
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#3B544A]">
              প্রতিটি গ্রাহকের সঙ্গে দীর্ঘস্থায়ী বিশ্বাসের সম্পর্ক গড়ে তোলাই আমাদের মূল লক্ষ্য। ছোট খুচরা প্রয়োজন হোক কিংবা বড় পাইকারি ও অনুষ্ঠান বাড়ির অর্ডার — প্রতিটি ক্ষেত্রেই আমরা সমান দায়িত্ব ও যত্ন নিয়ে কাজ করি।
            </p>

            <div className="mt-8 pt-6 border-t border-[#052419]/10 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#052419] px-6 py-3.5 text-sm font-semibold text-[#F5DE9F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#0E4D36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99B3B]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>সরাসরি কথা বলুন ({BUSINESS_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>

          {/* Right Structured Numbered Commitment List */}
          <div className="lg:col-span-7 divide-y divide-[#052419]/10 border-y border-[#052419]/10">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group py-6 sm:py-7 flex items-start gap-5 sm:gap-7"
              >
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#C99B3B] tabular-nums shrink-0 leading-none pt-1">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#052419] group-hover:text-[#0E4D36] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.7] text-[#3B544A]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
