import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Pause, Phone, RotateCw } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, buildWhatsAppUrl } from '../data/businessData';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 16,
      y: (px - 0.5) * 20,
      active: true,
    });
    setSpotlight({ x: px * 100, y: py * 100 });
  };

  const handleStageLeave = () => {
    setTilt({ x: 0, y: 0, active: false });
    setSpotlight({ x: 50, y: 40 });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#052419] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:min-h-[88vh] flex items-center"
    >
      {/* Subtle architectural radial glow — emerald & warm gold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 42%, rgba(201, 155, 59, 0.16), transparent 52%), radial-gradient(circle at 18% 82%, rgba(14, 77, 54, 0.55), transparent 55%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Column: Primary Brand Statement & Working CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            <p className="text-sm font-medium tracking-wide text-[#E5C16C]">
              পাইকারি ও খুচরা পোল্ট্রি সরবরাহকারী প্রতিষ্ঠান
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.35rem,4.6vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              {BUSINESS_INFO.brandName}
            </h1>

            <p className="mt-5 max-w-2xl font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-semibold leading-[1.35] text-[#F5DE9F]">
              “{BUSINESS_INFO.heroTagline}”
            </p>

            <p className="mt-4 max-w-xl text-base sm:text-[17px] leading-[1.75] text-white/85">
              {BUSINESS_INFO.heroSubtext}
            </p>

            {/* Two Large Working Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl bg-[#C99B3B] px-7 py-4 text-base font-bold text-[#052419] shadow-lg shadow-black/25 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#E5C16C] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C16C]"
              >
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>এখনই ফোন করুন</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl border border-[#E5C16C]/45 bg-[#093827]/85 px-7 py-4 text-base font-semibold text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#E5C16C] hover:bg-[#0E4D36] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C16C]"
              >
                <MessageCircle className="h-5 w-5 text-[#4ADE80] shrink-0" aria-hidden="true" />
                <span>WhatsApp-এ যোগাযোগ করুন</span>
              </a>
            </div>

            {/* Clean unboxed editorial metadata strip (Zero-Pill Discipline) */}
            <div className="mt-9 pt-6 border-t border-white/15 w-full max-w-xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/75">
                <span>মালিক: {BUSINESS_INFO.ownerName}</span>
                <span aria-hidden="true" className="text-[#C99B3B]">·</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums text-[#E5C16C] hover:underline font-medium"
                >
                  মোবাইল: {BUSINESS_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-[#C99B3B]">·</span>
                <span>পোল্ট্রি, কক ও দেশি মুরগি</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Realistic Interactive 3D Rotating Poultry Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              className="stage-perspective relative w-full max-w-[460px] aspect-square flex items-center justify-center select-none"
            >
              {/* Backlit Golden Halo behind the 3D showcase */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full blur-3xl opacity-55"
                style={{
                  background:
                    'radial-gradient(circle, rgba(229, 193, 108, 0.36) 0%, rgba(14, 77, 54, 0.25) 55%, transparent 75%)',
                }}
              />

              {/* Rotating 3D Golden Orbital Pedestal Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-6 h-24 flex items-center justify-center"
              >
                <div
                  className={`h-44 w-44 sm:h-56 sm:w-56 rounded-full border border-[#E5C16C]/35 ${
                    autoRotate ? 'animate-ring-3d' : ''
                  }`}
                  style={{
                    transform: autoRotate ? undefined : 'rotateX(74deg)',
                    boxShadow: '0 0 36px rgba(201, 155, 59, 0.22)',
                  }}
                />
              </div>

              {/* 3D Interactive Studio Showcase Frame */}
              <div
                className={`preserve-3d relative w-[92%] aspect-square rounded-[28px] overflow-hidden border border-[#E5C16C]/35 shadow-[0_32px_70px_-14px_rgba(0,0,0,0.72)] transition-transform duration-200 ease-out ${
                  autoRotate && !tilt.active ? 'animate-chicken-3d' : ''
                }`}
                style={
                  tilt.active
                    ? {
                        transform: `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
                      }
                    : undefined
                }
              >
                <SmartImage
                  src={IMAGES.heroStudio}
                  alt="SAMIM CHICKEN CENTER-এর স্বাস্থ্যবান ও মানসম্মত 3D পোল্ট্রি মুরগির স্টুডিও ছবি"
                  fallbackTitle="মানসম্মত পোল্ট্রি মুরগি"
                  loading="eager"
                  className="h-full w-full object-cover"
                />

                {/* Dynamic Studio Spotlight & Specular Lighting Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                  style={{
                    background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 240, 195, 0.22), transparent 55%)`,
                  }}
                />

                {/* Subtle Periodic Light Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F8E7B6]/20 to-transparent animate-sheen"
                />

                {/* Measured bottom contrast scrim for crisp caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#052419]/90 via-[#052419]/40 to-transparent px-5 pt-12 pb-4">
                  <p className="text-sm font-semibold text-white">
                    বাছাইকৃত ও স্বাস্থ্যবান পোল্ট্রি মুরগি
                  </p>
                  <p className="text-xs text-[#E5C16C]/90 mt-0.5">
                    3D ভিউ · মাউস ঘুরিয়ে আলো ও ছায়া দেখুন
                  </p>
                </div>
              </div>

              {/* Realistic Soft Floor Shadow underneath */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 h-6 w-3/4 rounded-full bg-black/55 blur-xl"
              />
            </div>

            {/* Functional 3D Motion Toggle Control */}
            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/85 whitespace-nowrap shrink-0 transition-colors hover:border-[#C99B3B]/60 hover:text-[#E5C16C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C16C]"
              >
                {autoRotate ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>3D ঘূর্ণন থামান</span>
                  </>
                ) : (
                  <>
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>3D ঘূর্ণন চালু করুন</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
