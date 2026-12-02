import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import {
  Sparkles,
  Crown,
  Gift,
  Clock,
  Check,
  Info,
  X,
  Wine,
  ArrowDown,
  Star,
  ChevronRight,
  ChevronLeft,
  Share2,
  Truck
} from 'lucide-react';
import reviewsData from '../data/googleReviews.json';
import {
  PLUM_CAKE_PRODUCTS,
  RUM_CAKE_PRODUCTS,
  ALL_CHRISTMAS_CAKES,
} from '../data/plumCakeData';
import {
  createWhatsAppOrderLink,
  createGeneralWhatsAppLink,
  createWhatsAppShareLink,
} from '../utils/whatsapp';
import {
  initMetaPixel,
  trackViewProduct,
  trackOrderClick,
  trackShareMenu,
} from '../utils/analytics';

// Lightweight deterministic snowflake positions for hero background
const SNOWFLAKES = [
  { id: 1, left: '6%', size: 4, duration: '11s', delay: '0s', opacity: 0.55 },
  { id: 2, left: '14%', size: 6, duration: '14s', delay: '2s', opacity: 0.45 },
  { id: 3, left: '23%', size: 3, duration: '10s', delay: '4s', opacity: 0.6 },
  { id: 4, left: '34%', size: 5, duration: '13s', delay: '1s', opacity: 0.5 },
  { id: 5, left: '45%', size: 4, duration: '12s', delay: '3.5s', opacity: 0.55 },
  { id: 6, left: '56%', size: 6, duration: '15s', delay: '0.8s', opacity: 0.4 },
  { id: 7, left: '67%', size: 3, duration: '9.5s', delay: '2.7s', opacity: 0.65 },
  { id: 8, left: '76%', size: 5, duration: '13.5s', delay: '1.6s', opacity: 0.5 },
  { id: 9, left: '85%', size: 4, duration: '11.5s', delay: '4.2s', opacity: 0.55 },
  { id: 10, left: '93%', size: 6, duration: '14.5s', delay: '0.4s', opacity: 0.45 },
];

const FAIRY_LIGHTS = [
  { color: '#C5A15B', delay: '0s' },
  { color: '#FFE4A3', delay: '0.4s' },
  { color: '#C5A15B', delay: '0.9s' },
  { color: '#F5D08A', delay: '1.3s' },
  { color: '#C5A15B', delay: '0.2s' },
  { color: '#FFE4A3', delay: '0.7s' },
  { color: '#C5A15B', delay: '1.1s' },
  { color: '#F5D08A', delay: '1.6s' },
  { color: '#C5A15B', delay: '0.5s' },
  { color: '#FFE4A3', delay: '1.0s' },
  { color: '#C5A15B', delay: '1.4s' },
  { color: '#F5D08A', delay: '0.3s' },
];

function HollyAccent({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M40 42C28 38 18 28 14 14C26 16 36 24 40 42Z"
        fill="#1E523F"
        stroke="#C5A15B"
        strokeWidth="1.2"
      />
      <path
        d="M40 42C52 38 62 28 66 14C54 16 44 24 40 42Z"
        fill="#173D30"
        stroke="#C5A15B"
        strokeWidth="1.2"
      />
      <circle cx="40" cy="44" r="4.5" fill="#8C233A" stroke="#C5A15B" strokeWidth="1" />
      <circle cx="34" cy="49" r="3.8" fill="#5A1728" stroke="#C5A15B" strokeWidth="1" />
      <circle cx="46" cy="49" r="3.8" fill="#7A1D33" stroke="#C5A15B" strokeWidth="1" />
    </svg>
  );
}

function ChristmasProductCard({ product, variant = 'plum', index = 0, onInspect }) {
  const isRum = variant === 'rum';
  const isRoyal = product.isRoyal;
  const orderUrl = createWhatsAppOrderLink({
    cakeName: product.name,
    category: product.category,
    totalPrice: product.price,
    notes: product.containsAlcohol
      ? 'Christmas Rum Cake Collection (Contains Real Rum)'
      : 'Christmas Plum Cake Collection',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className={`group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ${
        isRum
          ? isRoyal
            ? 'bg-gradient-to-b from-[#3A101B] to-[#260911] border border-[#C5A15B]/80 ring-1 ring-[#C5A15B]/40 shadow-[0_20px_50px_-12px_rgba(197,161,91,0.28)]'
            : 'bg-[#320D17]/95 border border-[#C5A15B]/35 shadow-[0_14px_35px_-12px_rgba(0,0,0,0.45)] hover:border-[#C5A15B]/65'
          : isRoyal
            ? 'bg-white border-2 border-[#C5A15B]/80 ring-1 ring-[#C5A15B]/30 shadow-[0_20px_48px_-14px_rgba(90,23,40,0.22)]'
            : 'bg-white border border-[#E9DEC9] shadow-[0_10px_30px_-12px_rgba(90,23,40,0.1)] hover:shadow-[0_20px_44px_-14px_rgba(23,61,48,0.18)] hover:border-[#C5A15B]/60'
      }`}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-[#173D30]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Subtle Luxury Corner Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-10">
            {isRoyal ? (
              <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#2B0C14] bg-gradient-to-r from-[#C5A15B] via-[#F2DC9F] to-[#C5A15B] animate-gold-shimmer shadow-md">
                <Crown className="w-3 h-3 flex-shrink-0" />
                <span>{product.badge}</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs shadow-xs ${
                  isRum
                    ? 'bg-[#5A1728]/90 text-[#F4D99B] border border-[#C5A15B]/45'
                    : 'bg-[#FFF8EF]/95 text-[#173D30] border border-[#C5A15B]/45'
                }`}
              >
                {product.badge}
              </span>
            )}
          </div>
        )}

        {/* Quick View Description Button */}
        <button
          type="button"
          onClick={() => onInspect(product)}
          className={`absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all shadow-sm border ${
            isRum
              ? 'bg-[#2B0C14]/90 text-[#F4D99B] border-[#C5A15B]/50 hover:bg-[#C5A15B] hover:text-[#2B0C14]'
              : 'bg-white/95 text-[#5A1728] border-[#C5A15B]/45 hover:bg-[#5A1728] hover:text-white'
          }`}
          aria-label={`View details for ${product.name}`}
          title="View description & details"
        >
          <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span
              className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest truncate ${
                isRum ? 'text-[#C5A15B]' : 'text-[#5A1728]'
              }`}
            >
              {product.category}
            </span>
            {product.containsAlcohol && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#5A1728] text-[#F4D99B] border border-[#C5A15B]/40 text-[8px] sm:text-[9px] font-semibold flex-shrink-0">
                <Wine className="w-2.5 h-2.5" />
                <span className="hidden sm:inline">Contains Rum</span>
                <span className="sm:hidden">Rum</span>
              </span>
            )}
          </div>

          <h3
            className={`font-serif text-sm sm:text-xl font-bold leading-snug line-clamp-2 ${
              isRum ? 'text-[#FFF8EF]' : 'text-[#1F171A]'
            }`}
          >
            {product.name}
          </h3>

          {/* Hidden on mobile so 2-column grid stays crisp; full description opens in modal */}
          <p
            className={`hidden sm:block text-xs sm:text-sm leading-relaxed line-clamp-2 ${
              isRum ? 'text-[#EADFD5]/85' : 'text-[#5B4E4A]'
            }`}
          >
            {product.description}
          </p>

          {product.preOrderNote && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#5A1728]/8 border border-[#5A1728]/25 text-[#5A1728] text-[10px] sm:text-xs font-semibold">
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#5A1728] flex-shrink-0" />
              <span>{product.preOrderNote}</span>
            </div>
          )}
        </div>

        {/* Footer: Price + CTA */}
        <div
          className={`pt-2.5 border-t space-y-2.5 ${
            isRum ? 'border-[#C5A15B]/20' : 'border-[#F0E6D6]'
          }`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span
                className={`text-base sm:text-2xl font-bold tracking-tight ${
                  isRum ? 'text-[#F4D99B]' : 'text-[#173D30]'
                }`}
              >
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span
                className={`ml-1.5 text-[9px] sm:text-[11px] ${
                  isRum ? 'text-[#D6C5B8]/75' : 'text-[#7A6D68]'
                }`}
              >
                INR
              </span>
            </div>

            {isRoyal && (
              <span
                className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${
                  isRum ? 'text-[#F4D99B]' : 'text-[#8C6825]'
                }`}
              >
                ★ Signature Pick
              </span>
            )}
          </div>

          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOrderClick(product)}
            className={`w-full inline-flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-98 ${
              isRum
                ? isRoyal
                  ? 'bg-gradient-to-r from-[#C5A15B] to-[#D9B978] hover:from-[#D4B06A] hover:to-[#E4C78A] text-[#2B0C14] shadow-md'
                  : 'bg-[#5A1728] hover:bg-[#701D32] text-[#FFF8EF] border border-[#C5A15B]/50'
                : isRoyal
                  ? 'bg-gradient-to-r from-[#5A1728] to-[#741F35] hover:from-[#491220] hover:to-[#5A1728] text-[#FFF8EF] border border-[#C5A15B]/60 shadow-md'
                  : 'bg-[#173D30] hover:bg-[#102B22] text-[#FFF8EF] shadow-xs'
            }`}
          >
            <span>Order Now</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function PlumCakePage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const location = useLocation();

  const handleInspectProduct = (product) => {
    setSelectedProduct(product);
    trackViewProduct(product);
  };

  // Initialize Meta Pixel if configured via VITE_META_PIXEL_ID
  useEffect(() => {
    initMetaPixel();
  }, []);

  // Top 2 highest-priced signature cakes for the hero slider
  const heroTopCakes = useMemo(
    () =>
      [...ALL_CHRISTMAS_CAKES]
        .sort((a, b) => b.price - a.price)
        .slice(0, 2),
    []
  );

  // Auto-advance the 2-cake hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroTopCakes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroTopCakes.length]);

  // Smooth scroll to #plum-cakes or #rum-cakes when navigated with hash
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [location.hash]);

  // Structured data (JSON-LD) for SEO
  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'The Baking Spot — Christmas Cake Collection',
      description:
        'Handcrafted Christmas Plum Cakes and Signature Rum Cakes prepared with premium fruits, nuts and festive flavours.',
      itemListElement: ALL_CHRISTMAS_CAKES.map((cake, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: cake.name,
          description: cake.description,
          image: `https://www.thebakingspot.com${cake.image}`,
          brand: {
            '@type': 'Brand',
            name: 'The Baking Spot',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: cake.price,
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    }),
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="pt-16 sm:pt-20 bg-[#FFF8EF] min-h-screen text-[#1F171A] font-sans overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* ============================================================ */}
        {/* 1. LUXURY CHRISTMAS HERO SECTION                             */}
        {/* ============================================================ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#173D30] via-[#133227] to-[#5A1728] text-[#FFF8EF] border-b border-[#C5A15B]/35">
          {/* Glowing Christmas Fairy Lights */}
          <div
            className="pointer-events-none absolute top-0 inset-x-0 flex justify-around px-4 py-2 z-10"
            aria-hidden="true"
          >
            {FAIRY_LIGHTS.map((light, i) => (
              <span
                key={i}
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-twinkle"
                style={{
                  backgroundColor: light.color,
                  boxShadow: `0 0 12px 3px ${light.color}`,
                  animationDelay: light.delay,
                }}
              />
            ))}
          </div>

          {/* Subtle Falling Snowflakes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {SNOWFLAKES.map((flake) => (
              <span
                key={flake.id}
                className="absolute -top-4 rounded-full bg-white animate-snowfall"
                style={{
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  opacity: flake.opacity,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                }}
              />
            ))}
          </div>

          {/* Subtle Holly & Pine Corner Decorations */}
          <div className="pointer-events-none absolute -top-2 -left-2 opacity-65 hidden sm:block">
            <HollyAccent className="w-24 h-24" />
          </div>
          <div className="pointer-events-none absolute bottom-3 right-4 opacity-50 hidden lg:block animate-float-slow">
            <Sparkles className="w-8 h-8 text-[#C5A15B]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 sm:pt-14 sm:pb-20">
            {/* Breadcrumb */}
            <nav
              className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#E8DCC8]/80 mb-2.5 sm:mb-5"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-[#FFF8EF] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]" />
              <span className="text-[#C5A15B] font-semibold">Christmas Cake Collection</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
              {/* Left Copy */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7 space-y-2.5 sm:space-y-5"
              >
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#5A1728]/70 border border-[#C5A15B]/50 text-[#F4D99B] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.18em]">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A15B]" />
                  <span>The Baking Spot • Christmas Edition</span>
                </div>

                <h1 className="font-serif text-2xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-[#FFFFFF]">
                  A Little Christmas,{' '}
                  <span className="text-[#F4D99B] italic font-semibold">
                    A Lot of Richness.
                  </span>
                </h1>

                <p className="text-xs sm:text-base lg:text-lg text-[#F5EDE2]/90 max-w-xl leading-snug sm:leading-relaxed">
                  Bring home the taste of Christmas! 🎄 Our handcrafted plum cakes and rich rum cakes are baked fresh in small batches, packed with soaked dry fruits, crunchy nuts and warm festive spices. Moist, rich and full of flavour in every slice. Perfect for family celebrations, gifting and late-night cravings. Order now while stocks last!
                </p>

                {/* Hero CTA Buttons */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 pt-1 sm:pt-2">
                  <a
                    href="#plum-cakes"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#D9B978] hover:from-[#D4B06A] hover:to-[#E4C78A] text-[#2B0C14] text-[11px] sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-all active:scale-98"
                  >
                    <span>Explore Collection</span>
                    <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>

                  <a
                    href={createGeneralWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF8EF] border border-[#C5A15B]/55 text-[11px] sm:text-sm font-bold uppercase tracking-wider backdrop-blur-xs transition-all active:scale-98"
                  >
                    <span>Order Favourite Cake</span>
                  </a>
                </div>

                {/* Craft Highlights (Equal-size grid) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-1 sm:pt-2 text-[10px] sm:text-xs text-[#F5EDE2]/90">
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 border border-white/15 text-center leading-tight">
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>100% Preservative Free</span>
                  </span>
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 border border-white/15 text-center leading-tight">
                    <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A15B] flex-shrink-0" />
                    <span>Premium Quality</span>
                  </span>
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 border border-white/15 text-center leading-tight">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A15B] flex-shrink-0" />
                    <span>Freshly Baked After Order</span>
                  </span>
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 border border-white/15 text-center leading-tight">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A15B] flex-shrink-0" />
                    <span>Pre-order 4 Hours Before</span>
                  </span>
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 border border-white/15 text-center leading-tight">
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>100% Zero Palm Oil</span>
                  </span>
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 border border-white/15 text-center leading-tight">
                    <Gift className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A15B] flex-shrink-0" />
                    <span>Festive Gifting Ready</span>
                  </span>
                </div>
              </motion.div>

              {/* Right Luxury 2-Cake Showcase Slider (Top 2 Costed Cakes) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12 }}
                className="lg:col-span-5"
              >
                <div className="relative max-w-md mx-auto">
                  <div className="rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 bg-gradient-to-br from-[#C5A15B]/70 via-[#C5A15B]/20 to-[#5A1728]/70 shadow-2xl">
                    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-square bg-[#173D30]">
                      {heroTopCakes.map((cake, idx) => (
                        <div
                          key={cake.id}
                          onClick={() => setSelectedProduct(cake)}
                          className={`absolute inset-0 cursor-pointer transition-opacity duration-500 ${
                            heroSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                          }`}
                        >
                          <img
                            src={cake.image}
                            alt={`${cake.name} — The Baking Spot Christmas Collection`}
                            fetchPriority={idx === 0 ? 'high' : 'auto'}
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3.5 sm:p-5">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#F4D99B]">
                                {cake.badge}
                              </span>
                              {cake.containsAlcohol && (
                                <span className="px-1.5 py-0.5 rounded-full bg-[#5A1728]/90 border border-[#C5A15B]/45 text-[#F4D99B] text-[9px] font-semibold">
                                  Contains Rum
                                </span>
                              )}
                            </div>
                            <div className="flex items-baseline justify-between mt-0.5 gap-2">
                              <p className="font-serif text-base sm:text-xl font-bold text-white truncate">
                                {cake.name}
                              </p>
                              <span className="text-sm sm:text-lg font-bold text-[#F4D99B] flex-shrink-0">
                                ₹{cake.price.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Prev / Next Slider Arrows */}
                      <button
                        type="button"
                        onClick={() =>
                          setHeroSlide((prev) => (prev - 1 + heroTopCakes.length) % heroTopCakes.length)
                        }
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/20 flex items-center justify-center transition-colors"
                        aria-label="Previous featured cake"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroSlide((prev) => (prev + 1) % heroTopCakes.length)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/20 flex items-center justify-center transition-colors"
                        aria-label="Next featured cake"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      {/* Slider Dots */}
                      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/35 backdrop-blur-xs px-2 py-1 rounded-full">
                        {heroTopCakes.map((cake, idx) => (
                          <button
                            key={cake.id}
                            type="button"
                            onClick={() => setHeroSlide(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              heroSlide === idx ? 'w-5 bg-[#F4D99B]' : 'w-1.5 bg-white/50'
                            }`}
                            aria-label={`Show ${cake.name}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quick Section Jump Bar */}
        <div className="bg-white/90 backdrop-blur-xs border-b border-[#E9DEC9] sticky top-[84px] sm:top-[92px] z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 overflow-x-auto">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#173D30] whitespace-nowrap">
              <Truck className="w-3.5 h-3.5 text-[#5A1728]" />
              <span>Free Delivery in Prateek Grand City &amp; Siddharth Vihar</span>
            </span>
            <div className="flex items-center gap-2">
              <a
                href="#plum-cakes"
                className="px-3.5 sm:px-4 py-1.5 rounded-full bg-[#173D30] text-[#FFF8EF] text-xs font-bold whitespace-nowrap hover:bg-[#102B22] transition-colors"
              >
                Signature Plum Cakes (6)
              </a>
              <a
                href="#rum-cakes"
                className="px-3.5 sm:px-4 py-1.5 rounded-full bg-[#5A1728] text-[#F4D99B] border border-[#C5A15B]/45 text-xs font-bold whitespace-nowrap hover:bg-[#46111F] transition-colors"
              >
                Signature Rum Cakes (2)
              </a>
            </div>
            <a
              href={createWhatsAppShareLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackShareMenu}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8EF] border border-[#C5A15B]/60 text-[#5A1728] text-xs font-bold whitespace-nowrap hover:bg-[#5A1728] hover:text-[#FFF8EF] transition-colors flex-shrink-0"
              title="Share Christmas Menu on WhatsApp"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share Menu</span>
            </a>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. SIGNATURE PLUM CAKES COLLECTION (6 PRODUCTS)              */}
        {/* ============================================================ */}
        <section id="plum-cakes" className="scroll-mt-32 py-12 sm:py-16 bg-[#FFF8EF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto mb-9 sm:mb-12 space-y-2.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5A1728]">
                <Star className="w-3.5 h-3.5 text-[#C5A15B] fill-[#C5A15B]" />
                <span>Non-Alcoholic Festive Classics</span>
                <Star className="w-3.5 h-3.5 text-[#C5A15B] fill-[#C5A15B]" />
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#173D30]">
                Signature Plum Cakes
              </h2>
              <p className="text-xs sm:text-base text-[#5B4E4A] leading-relaxed">
                Slow-baked in small batches with macerated dry fruits, roasted nuts, aromatic Christmas spices, and zero palm oil.
              </p>
            </motion.div>

            {/* 6 Product Cards (2-column on mobile, 3-column on desktop) */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {PLUM_CAKE_PRODUCTS.map((product, index) => (
                <ChristmasProductCard
                  key={product.id}
                  product={product}
                  variant="plum"
                  index={index}
                  onInspect={handleInspectProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. SIGNATURE RUM CAKES COLLECTION (2 PRODUCTS)               */}
        {/* ============================================================ */}
        <section
          id="rum-cakes"
          className="scroll-mt-32 relative py-14 sm:py-20 bg-gradient-to-b from-[#45111E] via-[#5A1728] to-[#2C0B13] text-[#FFF8EF] border-y border-[#C5A15B]/35"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-3"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 border border-[#C5A15B]/50 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F4D99B]">
                <Wine className="w-3.5 h-3.5 text-[#C5A15B]" />
                <span>Aged Rum Reserve</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FFFFFF]">
                Signature Rum Cakes
              </h2>
              <p className="text-xs sm:text-base text-[#EADFD5]/90 leading-relaxed">
                Richly matured Christmas cakes steeped in real rum with caramelized fruits and toasted nuts for connoisseurs.
              </p>

              {/* Explicit Alcohol Notice */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#260911]/85 border border-[#C5A15B]/45 text-[#F4D99B] text-[11px] sm:text-xs font-semibold">
                <Wine className="w-4 h-4 flex-shrink-0 text-[#C5A15B]" />
                <span>
                  Important: Prepared with real rum — these cakes contain actual alcohol.
                </span>
              </div>
            </motion.div>

            {/* 2 Rum Cake Showcase Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-8 max-w-4xl mx-auto">
              {RUM_CAKE_PRODUCTS.map((product, index) => (
                <ChristmasProductCard
                  key={product.id}
                  product={product}
                  variant="rum"
                  index={index}
                  onInspect={handleInspectProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. VERIFIED GOOGLE REVIEWS TRUST SECTION                     */}
        {/* ============================================================ */}
        <section className="py-12 sm:py-16 bg-[#FFF8EF] border-b border-[#E9DEC9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#C5A15B]/50 text-[#5A1728] text-[11px] font-bold uppercase tracking-wider mb-2">
                  <Star className="w-3.5 h-3.5 text-[#C5A15B] fill-[#C5A15B]" />
                  <span>
                    {reviewsData.overallRating || 4.9}★ Google Rating ({reviewsData.totalReviews || 32}+ Verified Reviews)
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#173D30]">
                  Loved by Families in Siddharth Vihar
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173D30]">
                <Truck className="w-4 h-4 text-[#5A1728]" />
                Free Doorstep Delivery in Prateek Grand City
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {(reviewsData.reviews || []).slice(0, 3).map((review) => (
                <div
                  key={review.name}
                  className="bg-white rounded-2xl border border-[#E9DEC9] p-5 shadow-xs flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating || 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 text-[#C5A15B] fill-[#C5A15B]"
                        />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-[#5B4E4A] leading-relaxed line-clamp-4">
                      "{review.text}"
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 pt-2 border-t border-[#F0E6D6]">
                    {review.localPhoto && (
                      <img
                        src={review.localPhoto}
                        alt={review.name}
                        loading="lazy"
                        className="w-8 h-8 rounded-full object-cover border border-[#C5A15B]/50"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1F171A] truncate">
                        {review.name}
                      </p>
                      <p className="text-[10px] text-[#7A6D68]">
                        Verified Google Review • {review.relative_time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. CHRISTMAS GIFTING / CLOSING BANNER                        */}
        {/* ============================================================ */}
        <section className="py-14 sm:py-20 bg-[#FFF8EF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#173D30] via-[#1C4738] to-[#5A1728] text-[#FFF8EF] border border-[#C5A15B]/50 shadow-2xl p-7 sm:p-12 lg:p-14 text-center"
            >
              <div className="pointer-events-none absolute top-3 left-3 opacity-35 hidden sm:block">
                <HollyAccent className="w-16 h-16" />
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 opacity-35 hidden sm:block">
                <HollyAccent className="w-16 h-16" />
              </div>

              <div className="relative z-10 max-w-2xl mx-auto space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C5A15B]/50 text-[#F4D99B] text-[11px] font-bold uppercase tracking-widest">
                  <Gift className="w-3.5 h-3.5" />
                  <span>Festive &amp; Corporate Gifting</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Make This Christmas Richer &amp; Sweeter.
                </h2>

                <p className="text-sm sm:text-base text-[#F5EDE2]/90 leading-relaxed">
                  Handcrafted festive cakes, rich ingredients and unforgettable Christmas flavours. Make your celebrations special with The Baking Spot. Ordering 5+ cakes for family or office gifting? Message us for custom festive hampers!
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={createGeneralWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackOrderClick({ name: 'Christmas Cake Enquiry', price: 0 })}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#D9B978] hover:from-[#D4B06A] hover:to-[#E4C78A] text-[#2B0C14] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-all active:scale-98"
                  >
                    <span>Order Your Christmas Cake</span>
                  </a>
                  <a
                    href={createWhatsAppShareLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={trackShareMenu}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF8EF] border border-[#C5A15B]/55 text-xs sm:text-sm font-bold uppercase tracking-wider backdrop-blur-xs transition-all active:scale-98"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share With Family</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PRODUCT DESCRIPTION QUICK-VIEW MODAL                         */}
        {/* ============================================================ */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
              onClick={() => setSelectedProduct(null)}
            />
            <div className="relative z-10 w-full max-w-md bg-[#FFF8EF] rounded-2xl border border-[#C5A15B]/60 shadow-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-white/95 hover:bg-[#5A1728] text-[#1F171A] hover:text-white shadow-sm border border-[#E9DEC9] transition-colors"
                aria-label="Close product details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square bg-[#173D30] overflow-hidden relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FFF8EF]/95 text-[#5A1728] text-[10px] font-bold uppercase tracking-wider border border-[#C5A15B]/50 shadow-xs">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#5A1728]">
                    {selectedProduct.category}
                  </span>
                  {selectedProduct.containsAlcohol && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#5A1728] text-[#F4D99B] text-[10px] font-semibold">
                      <Wine className="w-3 h-3" />
                      Contains Real Rum
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F171A] leading-snug">
                  {selectedProduct.name}
                </h3>

                <p className="text-sm text-[#5B4E4A] leading-relaxed">
                  {selectedProduct.description}
                </p>

                {selectedProduct.preOrderNote && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#5A1728]/10 border border-[#5A1728]/30 text-[#5A1728] text-xs font-bold">
                    <Clock className="w-3.5 h-3.5 text-[#5A1728] flex-shrink-0" />
                    <span>{selectedProduct.preOrderNote}</span>
                  </div>
                )}

                {selectedProduct.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProduct.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-white text-[#173D30] text-[11px] font-semibold border border-[#E9DEC9]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-[#E9DEC9]">
                  <div>
                    <span className="text-2xl font-bold text-[#173D30]">
                      ₹{selectedProduct.price.toLocaleString('en-IN')}
                    </span>
                    <span className="ml-1.5 text-xs text-[#7A6D68]">INR</span>
                  </div>

                  <a
                    href={createWhatsAppOrderLink({
                      cakeName: selectedProduct.name,
                      category: selectedProduct.category,
                      totalPrice: selectedProduct.price,
                      notes: selectedProduct.containsAlcohol
                        ? 'Christmas Rum Cake Collection (Contains Real Rum)'
                        : 'Christmas Plum Cake Collection',
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackOrderClick(selectedProduct)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#5A1728] hover:bg-[#46111F] text-[#FFF8EF] text-xs font-bold uppercase tracking-wider shadow-xs transition-all"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
