export const BUSINESS_INFO = {
  brandName: 'SAMIM CHICKEN CENTER',
  ownerName: 'MOHASIN MOLLA',
  phoneDisplay: '7908204173',
  phoneHref: 'tel:+917908204173',
  whatsappNumber: '917908204173',
  defaultWhatsappMessage:
    'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
  heroTagline: 'বিশ্বাসের সঙ্গে মানসম্মত মুরগি সরবরাহই আমাদের অঙ্গীকার।',
  heroSubtext:
    'আপনার প্রতিদিনের চাহিদা থেকে শুরু করে বড় অনুষ্ঠান বাড়ি পর্যন্ত, সব ধরনের মুরগি সরবরাহে আমরা আছি আপনার পাশে।',
  businessType: 'সমস্ত ধরনের পোল্ট্রি মুরগি সরবরাহ।',
  footerMotto: 'আপনার আস্থা, আমাদের দায়িত্ব।',
  copyright: '© SAMIM CHICKEN CENTER. সর্বস্বত্ব সংরক্ষিত।',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BUSINESS_INFO.defaultWhatsappMessage;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroStudio: '/src/assets/images/hero_chicken_studio_1796380917638.jpg',
  broilerFarm: '/src/assets/images/poultry_broiler_farm_1796380918759.jpg',
  cockBird: '/src/assets/images/poultry_cock_bird_1796380919325.jpg',
  deshiBird: '/src/assets/images/poultry_deshi_bird_1796380921731.jpg',
  supplyLogistics: '/src/assets/images/poultry_supply_logistics_1796380920760.jpg',
  weddingCatering: '/src/assets/images/bengali_wedding_catering_1796380922826.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  whatsappQuery: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'wholesale',
    number: '০১',
    title: 'পাইকারি মুরগি সরবরাহ',
    subtitle: 'বৃহৎ পরিমাণ ও ব্যবসায়িক সরবরাহ',
    description:
      'পাইকারি ব্যবসায়ী ও বড় চাহিদার জন্য সরাসরি স্বাস্থ্যবান ও বাছাইকৃত মুরগি সময়মতো সরবরাহ করা হয়।',
    image: IMAGES.supplyLogistics,
    imageAlt: 'পাইকারি মুরগি সরবরাহ ব্যবস্থা ও পরিবহন',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে পাইকারি মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
    featured: true,
  },
  {
    id: 'retail',
    number: '০২',
    title: 'খুচরা মুরগি সরবরাহ',
    subtitle: 'প্রতিদিনের পারিবারিক চাহিদা',
    description:
      'ঘরোয়া ও দৈনন্দিন প্রয়োজনের জন্য টাটকা ও মানসম্মত পোল্ট্রি, কক ও দেশি মুরগি যত্নসহকারে সরবরাহ।',
    image: IMAGES.heroStudio,
    imageAlt: 'টাটকা ও স্বাস্থ্যবান খুচরা মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে খুচরা মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
  },
  {
    id: 'events',
    number: '০৩',
    title: 'অনুষ্ঠান বাড়িতে মুরগি সরবরাহ',
    subtitle: 'সামাজিক ও পারিবারিক আয়োজন',
    description:
      'জন্মদিন, অন্নপ্রাশন, ধর্মীয় ও সামাজিক অনুষ্ঠানের জন্য চাহিদা অনুযায়ী নির্দিষ্ট সময়ে মুরগি পৌঁছে দেওয়া হয়।',
    image: IMAGES.weddingCatering,
    imageAlt: 'অনুষ্ঠান বাড়ির ভোজ ও ক্যাটারিং আয়োজন',
    objectPosition: 'center center',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে অনুষ্ঠান বাড়িতে মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
  },
  {
    id: 'wedding',
    number: '০৪',
    title: 'বিয়ে বাড়িতে মুরগি সরবরাহ',
    subtitle: 'বিশেষ দিনের নির্ভরযোগ্য সঙ্গী',
    description:
      'বিয়ে বাড়ি ও বৌভাতের বড় আয়োজনের জন্য একটানা, বাছাইকৃত ও মানসম্মত মুরগি সরবরাহের সম্পূর্ণ ব্যবস্থা।',
    image: IMAGES.deshiBird,
    imageAlt: 'বিয়ে বাড়ির বিশেষ আয়োজনের জন্য বাছাইকৃত মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে বিয়ে বাড়িতে মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
  },
  {
    id: 'hotel',
    number: '০৫',
    title: 'হোটেল ও রেস্টুরেন্টে মুরগি সরবরাহ',
    subtitle: 'হোটেল ও ক্যাটারিং পরিষেবা',
    description:
      'হোটেল, রেস্টুরেন্ট ও পেশাদার ক্যাটারিং ব্যবসায়ীদের জন্য নির্দিষ্ট ওজন ও মান বজায় রেখে নিয়মিত সরবরাহ।',
    image: IMAGES.cockBird,
    imageAlt: 'হোটেল ও রেস্টুরেন্টের জন্য মানসম্মত কক ও পোল্ট্রি মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে হোটেল ও রেস্টুরেন্টে মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
  },
  {
    id: 'shop',
    number: '০৬',
    title: 'দোকানে নিয়মিত মুরগি সরবরাহ',
    subtitle: 'প্রতিদিনের নিরবচ্ছিন্ন জোগান',
    description:
      'মুরগির দোকানের মালিকদের জন্য প্রতিদিন সকালে নির্দিষ্ট সময়ে সুস্থ ও তাজা পোল্ট্রি মুরগি সরবরাহ।',
    image: IMAGES.broilerFarm,
    imageAlt: 'মুরগির দোকানে নিয়মিত সরবরাহের জন্য ফার্মের মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে দোকানে নিয়মিত মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
    featured: true,
  },
];

export type ProductCategory = 'all' | 'poultry' | 'traditional' | 'special';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  whatsappQuery: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'poultry-chicken',
    name: 'পোল্ট্রি মুরগি',
    category: 'poultry',
    categoryLabel: 'নিয়মিত সরবরাহ',
    summary:
      'আধুনিক ও পরিচ্ছন্ন পরিবেশে পালিত সুস্থ, সতেজ ও নরম মাংসের ব্রয়লার পোল্ট্রি মুরগি — পাইকারি ও খুচরা উভয় ক্ষেত্রেই উপলব্ধ।',
    image: IMAGES.broilerFarm,
    imageAlt: 'স্বাস্থ্যবান সাদা পোল্ট্রি মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে পোল্ট্রি মুরগি সম্পর্কে জানতে চাই।',
  },
  {
    id: 'cock-chicken',
    name: 'কক মুরগি',
    category: 'traditional',
    categoryLabel: 'স্বাদে অনন্য',
    summary:
      'বিয়ে বাড়ি, হোটেল ও বিশেষ রান্নার জন্য দারুণ জনপ্রিয় উন্নত মানের সুস্থ ও চটপটে কক মুরগি।',
    image: IMAGES.cockBird,
    imageAlt: 'উন্নত মানের সোনালি কক মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে কক মুরগি সম্পর্কে জানতে চাই।',
  },
  {
    id: 'deshi-chicken',
    name: 'দেশি মুরগি',
    category: 'traditional',
    categoryLabel: 'খাঁটি ও প্রাকৃতিক',
    summary:
      'খাঁটি স্বাদ ও পুষ্টিগুণে ভরপুর বাছাইকৃত দেশি মুরগি — ঘরোয়া রান্না ও বিশেষ অতিথির আপ্যায়নের জন্য উপযুক্ত।',
    image: IMAGES.deshiBird,
    imageAlt: 'খাঁটি ও প্রাকৃতিক দেশি মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে দেশি মুরগি সম্পর্কে জানতে চাই।',
  },
  {
    id: 'other-chicken',
    name: 'অন্যান্য ধরনের মুরগি',
    category: 'special',
    categoryLabel: 'চাহিদা অনুযায়ী',
    summary:
      'বিশেষ অনুষ্ঠান, রেস্টুরেন্ট কিংবা গ্রাহকের নিজস্ব চাহিদা অনুযায়ী বিভিন্ন জাতের ও নির্দিষ্ট ওজনের পোল্ট্রি মুরগি সরবরাহ।',
    image: IMAGES.heroStudio,
    imageAlt: 'অন্যান্য বিশেষ ধরনের পোল্ট্রি মুরগি',
    whatsappQuery:
      'নমস্কার, আমি SAMIM CHICKEN CENTER থেকে অন্যান্য ধরনের মুরগি সরবরাহ সম্পর্কে জানতে চাই।',
  },
];

export interface WhyUsPoint {
  number: string;
  title: string;
  detail: string;
}

export const WHY_CHOOSE_US: WhyUsPoint[] = [
  {
    number: '০১',
    title: 'সব ধরনের মুরগি সরবরাহ।',
    detail: 'পোল্ট্রি, কক, দেশি ও চাহিদা অনুযায়ী বিভিন্ন জাতের মুরগি এক ছাদের নিচেই।',
  },
  {
    number: '০২',
    title: 'পাইকারি ও খুচরা পরিষেবা।',
    detail: 'ব্যবসায়িক পাইকারি প্রয়োজন কিংবা দৈনন্দিন খুচরা চাহিদা—সব ক্ষেত্রেই সমান গুরুত্ব।',
  },
  {
    number: '০৩',
    title: 'অনুষ্ঠান বাড়ির জন্য সরবরাহের সুবিধা।',
    detail: 'বিয়ে বাড়ি, সামাজিক বা ধর্মীয় আয়োজনের বড় চাহিদা নিখুঁতভাবে পূরণের নিশ্চয়তা।',
  },
  {
    number: '০৪',
    title: 'গ্রাহকের চাহিদা অনুযায়ী যোগাযোগ।',
    detail: 'ফোন বা WhatsApp-এর মাধ্যমে সরাসরি মালিকের সঙ্গে কথা বলে দ্রুত ব্যবস্থা গ্রহণ।',
  },
  {
    number: '০৫',
    title: 'নির্ভরযোগ্য ও আন্তরিক পরিষেবা।',
    detail: 'দীর্ঘমেয়াদি আস্থা, সময়ানুবর্তিতা এবং আন্তরিক ব্যবহারই আমাদের ব্যবসার মূল শক্তি।',
  },
];

export const EVENT_TYPES = [
  'বিয়ে বাড়ি',
  'জন্মদিন',
  'সামাজিক অনুষ্ঠান',
  'ধর্মীয় অনুষ্ঠান',
  'হোটেল ও ক্যাটারিং',
] as const;

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  span?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-1',
    title: 'মানসম্মত পোল্ট্রি মুরগি',
    caption: 'বাছাইকৃত সুস্থ ও পরিচ্ছন্ন পোল্ট্রি মুরগির স্টুডিও উপস্থাপনা',
    image: IMAGES.heroStudio,
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g-2',
    title: 'আধুনিক ও পরিচ্ছন্ন ফার্ম',
    caption: 'স্বাস্থ্যসম্মত পরিবেশে পোল্ট্রি মুরগির যত্ন ও নির্বাচন',
    image: IMAGES.broilerFarm,
  },
  {
    id: 'g-3',
    title: 'উন্নত মানের কক মুরগি',
    caption: 'অনুষ্ঠান ও হোটেল রান্নার জন্য সেরা কক মুরগি',
    image: IMAGES.cockBird,
  },
  {
    id: 'g-4',
    title: 'খাঁটি দেশি মুরগি',
    caption: 'প্রাকৃতিক পরিবেশে বেড়ে ওঠা পুষ্টিকর দেশি মুরগি',
    image: IMAGES.deshiBird,
  },
  {
    id: 'g-5',
    title: 'পাইকারি ও দোকান সরবরাহ ব্যবস্থা',
    caption: 'প্রতিদিন সময়মতো দোকানে ও পাইকারি কেন্দ্রে সরবরাহ',
    image: IMAGES.supplyLogistics,
  },
  {
    id: 'g-6',
    title: 'অনুষ্ঠান ও বিয়ে বাড়ির আয়োজন',
    caption: 'বড় ভোজ, বিয়ে বাড়ি ও ক্যাটারিংয়ের জন্য নির্ভরযোগ্য সরবরাহ',
    image: IMAGES.weddingCatering,
    span: 'md:col-span-2',
  },
];
