import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/businessData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp-এ SAMIM CHICKEN CENTER-এর সঙ্গে যোগাযোগ করুন"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 sm:px-5 h-13 text-white shadow-[0_12px_30px_-6px_rgba(22,163,74,0.6)] border border-white/25 transition-transform duration-150 hover:scale-105 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp যোগাযোগ
      </span>
    </a>
  );
}
