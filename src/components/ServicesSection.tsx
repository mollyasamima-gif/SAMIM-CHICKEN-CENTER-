import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/businessData';
import { SmartImage } from './SmartImage';
import { TiltCard3D } from './TiltCard3D';

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#052419]/10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#9F7520]">
              আমাদের পরিষেবা
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-tight text-[#052419]">
              প্রতিদিনের দোকান থেকে বড় অনুষ্ঠান বাড়ি — সর্বত্র নির্ভরযোগ্য সরবরাহ
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#344E43]">
            খুচরা ও পাইকারি ব্যবসায়ী, মুরগির দোকান, হোটেল-রেস্টুরেন্ট এবং সামাজিক অনুষ্ঠানের জন্য আমাদের রয়েছে সুশৃঙ্খল ও সময়ানুবর্তী মুরগি সরবরাহ ব্যবস্থা।
          </p>
        </div>

        {/* Asymmetric 3D Bento Grid for All 6 Services */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {SERVICES.map((service, index) => {
            // Bento span rhythm: 7+5, 4+4+4 or 6+6 balanced rows
            const colSpan =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                ? 'lg:col-span-5'
                : index === 4
                ? 'lg:col-span-5'
                : index === 5
                ? 'lg:col-span-7'
                : 'lg:col-span-6';

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={colSpan}
              >
                <TiltCard3D
                  maxTilt={6}
                  className="group h-full rounded-2xl border border-[#052419]/10 bg-[#F9FBF9] overflow-hidden transition-shadow duration-200 hover:border-[#C99B3B]/55 hover:shadow-[0_20px_44px_-22px_rgba(5,36,25,0.28)]"
                >
                  <div className="flex h-full flex-col">
                    {/* HD Service Photo */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#052419]">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        style={
                          service.objectPosition
                            ? { objectPosition: service.objectPosition }
                            : undefined
                        }
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052419]/75 via-[#052419]/15 to-transparent"
                      />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs text-white/90">
                        <span className="font-display text-sm font-semibold text-[#E5C16C]">
                          {service.number}. {service.subtitle}
                        </span>
                      </div>
                    </div>

                    {/* Clean Card Content */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#052419] leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-[1.7] text-[#3B544A]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#052419]/8 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#5A7368]">
                          সরাসরি WhatsApp-এ তথ্য জানুন
                        </span>
                        <a
                          href={buildWhatsAppUrl(service.whatsappQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052419] whitespace-nowrap shrink-0 transition-colors hover:text-[#9F7520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99B3B]"
                        >
                          <span>যোগাযোগ করুন</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
