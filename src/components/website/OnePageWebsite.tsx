import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Mail,
  MapPin,
  Menu,
  X,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_INFO,
  HERO_MEDIA,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  PROOF_METRICS,
  SERVICES,
} from '../../data/brandData';
import { useTransparentHeaderLogo } from '../../utils/logoProcessor';

export type StudioTab = 'logo' | 'print' | 'card' | 'elementor';

interface OnePageWebsiteProps {
  onJumpToStudio: (tab: StudioTab) => void;
  embeddedMobile?: boolean;
}

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1621] via-[#11151B] to-[#090B0E] p-6 text-center ${className}`}
      >
        <Camera className="h-8 w-8 text-[#1AA8E8] mb-2" strokeWidth={1.6} />
        <span className="text-sm font-medium text-slate-300">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const OnePageWebsite: React.FC<OnePageWebsiteProps> = ({
  onJumpToStudio,
  embeddedMobile = false,
}) => {
  const headerLogoUrl = useTransparentHeaderLogo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'real-estate' | 'resorts' | 'inspections'>('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  // Quote Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(SERVICES[0].title);
  const [location, setLocation] = useState('');
  const [timeline, setTimeline] = useState('Within 2 Weeks');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState<{
    name: string;
    email: string;
    serviceType: string;
    location: string;
    timeline: string;
  } | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const filteredPortfolio =
    portfolioFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === portfolioFilter);

  const handleSelectServiceForQuote = (title: string) => {
    setServiceType(title);
    setSubmittedQuote(null);
    const el = document.getElementById('quote');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your name so we know who to address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!location.trim()) {
      setFormError('Please provide the property town or project location.');
      return;
    }

    setSubmittedQuote({
      name: name.trim(),
      email: email.trim(),
      serviceType,
      location: location.trim(),
      timeline,
    });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Aerial Media Quote Request: ${serviceType} (${location || 'Project'})`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nService: ${serviceType}\nLocation: ${location}\nTarget Window: ${timeline}\n\nProject Details:\n${notes || 'Please send availability and pricing.'}`
    );
    return `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-[#090B0E] text-[#F1F5F9]">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B0E]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Header Logo */}
          <a
            href="#top"
            aria-label="Nutmeg Aerial Media — Home"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA8E8] rounded py-1"
          >
            <img
              src={headerLogoUrl}
              alt="Nutmeg Aerial Media"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Concise Single-line Navigation Links */}
          {!embeddedMobile && (
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
            >
              <a
                href="#services"
                className="hover:text-white hover:underline underline-offset-4 decoration-[#1AA8E8] transition-colors whitespace-nowrap shrink-0"
              >
                Services
              </a>
              <a
                href="#portfolio"
                className="hover:text-white hover:underline underline-offset-4 decoration-[#1AA8E8] transition-colors whitespace-nowrap shrink-0"
              >
                Portfolio
              </a>
              <a
                href="#credentials"
                className="hover:text-white hover:underline underline-offset-4 decoration-[#1AA8E8] transition-colors whitespace-nowrap shrink-0"
              >
                Credentials
              </a>
              <button
                type="button"
                onClick={() => onJumpToStudio('logo')}
                className="hover:text-white hover:underline underline-offset-4 decoration-[#1AA8E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Brand &amp; Print
              </button>
              <button
                type="button"
                onClick={() => onJumpToStudio('card')}
                className="hover:text-white hover:underline underline-offset-4 decoration-[#1AA8E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Business Card
              </button>
            </nav>
          )}

          {/* Zone 3: Single Primary Action (+ Mobile Menu Toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#1AA8E8] px-4 py-2 text-sm font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Request Quote
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`${embeddedMobile ? 'inline-flex' : 'inline-flex lg:hidden'} h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/5`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#0D1015] px-6 py-4 space-y-1">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-slate-200 hover:text-[#1AA8E8]"
            >
              Services
            </a>
            <a
              href="#portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-slate-200 hover:text-[#1AA8E8]"
            >
              Portfolio
            </a>
            <a
              href="#credentials"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-slate-200 hover:text-[#1AA8E8]"
            >
              Credentials
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpToStudio('logo');
              }}
              className="flex min-h-[44px] w-full items-center text-left text-sm font-medium text-slate-200 hover:text-[#1AA8E8]"
            >
              Brand &amp; Print Kit
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpToStudio('card');
              }}
              className="flex min-h-[44px] w-full items-center text-left text-sm font-medium text-slate-200 hover:text-[#1AA8E8]"
            >
              Business Card Designer
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpToStudio('elementor');
              }}
              className="flex min-h-[44px] w-full items-center text-left text-sm font-medium text-slate-200 hover:text-[#1AA8E8]"
            >
              Elementor Template Export
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
          <div className={`grid gap-10 ${embeddedMobile ? 'grid-cols-1' : 'lg:grid-cols-12 lg:items-stretch'}`}>
            {/* Left Typographic Column */}
            <div className={`${embeddedMobile ? '' : 'lg:col-span-6'} flex flex-col justify-between gap-8`}>
              <div className="space-y-6">

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-slate-400">
                  <span className="text-[#1AA8E8]">{BRAND_INFO.credentials}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BRAND_INFO.serviceArea}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BRAND_INFO.website}</span>
                </div>

                <h1
                  className="font-display font-bold tracking-tight text-white"
                  style={{ fontSize: embeddedMobile ? '2.25rem' : 'clamp(2.35rem, 3.8vw, 3.6rem)', lineHeight: 1.08, textWrap: 'balance' }}
                >
                  Perspective Elevated for Real Estate, Resorts &amp; Commercial Sites.
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-300">
                  {BRAND_INFO.businessName} delivers crisp 48MP aerial photography and stabilized 4K video for private
                  homes, golf courses, ski resorts, roof inspections, and construction milestones—flown safely by an FAA
                  Part 107 certified pilot.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1AA8E8] px-6 py-3.5 text-sm font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                >
                  Request Aerial Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onJumpToStudio('logo')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#1AA8E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Brand, Print &amp; Elementor Kit
                </button>
              </div>
            </div>

            {/* Right Dominant 16:9 Visual Carrier */}
            <div className={`${embeddedMobile ? '' : 'lg:col-span-6'} flex`}>
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#11151B]">
                <ImageWithFallback
                  src={HERO_MEDIA.imageUrl}
                  alt={HERO_MEDIA.alt}
                  className="h-full min-h-[280px] w-full object-cover lg:min-h-[420px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/85 via-[#090B0E]/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-medium text-[#1AA8E8]">Featured Capture · Long Island Sound</p>
                    <p className="font-display text-lg font-semibold text-white">
                      Coastal Estate &amp; Shoreline Survey
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-300 tabular-nums">
                    4K/60fps · 185 ft AGL
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip */}
          <div className={`mt-12 grid gap-6 border-t border-white/10 pt-8 ${embeddedMobile ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'}`}>
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-xs font-medium text-slate-400">{metric.label}</p>
                <p className="font-display text-xl font-bold tracking-tight text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-400">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section — Numbered Editorial Architecture */}
      <section id="services" className="border-b border-white/10 bg-[#0D1015]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#1AA8E8] uppercase">
                Aerial Photography &amp; Videography
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl" style={{ textWrap: 'balance' }}>
                Specialized flight coverage tailored to your property or project.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Every mission includes pre-flight airspace authorization, weather scheduling, and color-graded digital
              delivery.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {SERVICES.map((svc) => (
              <div
                key={svc.number}
                className={`grid gap-6 py-7 transition-colors hover:bg-white/[0.02] ${
                  embeddedMobile ? 'grid-cols-1' : 'lg:grid-cols-12 lg:items-center'
                }`}
              >
                <div className={embeddedMobile ? '' : 'lg:col-span-4'}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm font-medium text-[#1AA8E8] tabular-nums">
                      {svc.number}.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white">{svc.title}</h3>
                  </div>
                  <p className="mt-1.5 pl-9 text-xs text-slate-400">{svc.applications}</p>
                </div>

                <div className={embeddedMobile ? '' : 'lg:col-span-5'}>
                  <p className="text-sm leading-relaxed text-slate-300">{svc.summary}</p>
                  <p className="mt-2 text-xs font-medium text-slate-400">{svc.deliverables}</p>
                </div>

                <div className={`${embeddedMobile ? '' : 'lg:col-span-3 lg:text-right'}`}>
                  <button
                    type="button"
                    onClick={() => handleSelectServiceForQuote(svc.title)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#12161C] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#1AA8E8] hover:text-[#1AA8E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book This Service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery — Interactive Filter + Lightbox */}
      <section id="portfolio" className="border-b border-white/10 bg-[#090B0E]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#1AA8E8] uppercase">Selected Aerial Work</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Clarity from 400 feet and below.
              </h2>
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter aerial portfolio"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#11151B] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Work' },
                  { id: 'real-estate', label: 'Real Estate' },
                  { id: 'resorts', label: 'Golf & Resorts' },
                  { id: 'inspections', label: 'Inspections' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={portfolioFilter === tab.id}
                  onClick={() => setPortfolioFilter(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    portfolioFilter === tab.id
                      ? 'bg-[#1AA8E8] text-[#090B0E]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className={`grid gap-6 ${embeddedMobile ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
            {filteredPortfolio.map((item, idx) => {
              const isFeatured = !embeddedMobile && portfolioFilter === 'all' && idx === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#11151B] text-left transition-colors hover:border-[#1AA8E8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA8E8] cursor-pointer ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className={`relative w-full overflow-hidden ${isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.location}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/90 via-[#090B0E]/20 to-transparent" />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                      <span className="text-[#1AA8E8] font-medium">{item.categoryLabel}</span>
                      <span className="font-mono tabular-nums">{item.altitude}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white group-hover:text-[#1AA8E8] transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.resolution}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pilot Credentials & Flight Workflow */}
      <section id="credentials" className="border-b border-white/10 bg-[#0D1015]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className={`grid gap-12 ${embeddedMobile ? 'grid-cols-1' : 'lg:grid-cols-12 lg:items-start'}`}>
            <div className={`${embeddedMobile ? '' : 'lg:col-span-5'} space-y-5`}>
              <p className="text-xs font-semibold tracking-wider text-[#1AA8E8] uppercase">
                Pilot &amp; Flight Standards
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Direct service from an FAA Certified Remote Pilot.
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                When you book {BRAND_INFO.businessName}, you work directly with {BRAND_INFO.owner}—never an outsourced
                subcontractor. Every shoot is planned around sun angle, airspace compliance, and property privacy.
              </p>

              <div className="rounded-xl border border-white/10 bg-[#12161C] p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#1AA8E8] shrink-0" />
                  <div>
                    <p className="font-display text-base font-semibold text-white">{BRAND_INFO.owner}</p>
                    <p className="text-xs text-slate-400">{BRAND_INFO.title}</p>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-300">
                  <span>{BRAND_INFO.credentials}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BRAND_INFO.website}</span>
                  <span aria-hidden="true">·</span>
                  <a href={`mailto:${BRAND_INFO.email}`} className="text-[#1AA8E8] hover:underline">
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className={`${embeddedMobile ? '' : 'lg:col-span-7'} divide-y divide-white/10 border-t border-b border-white/10`}>
              {[
                {
                  step: '01',
                  title: 'Airspace Check & Shot List',
                  desc: 'We verify FAA LAANC airspace authorization for your address, coordinate golden-hour or mid-day sun angles, and lock in key vantage points.',
                },
                {
                  step: '02',
                  title: 'On-Site Precision Flight',
                  desc: 'Quiet, stabilized aerial capture with dual-redundant flight hardware—capturing bracketed 48MP HDR stills and smooth 4K/60fps cinema movements.',
                },
                {
                  step: '03',
                  title: 'Color Grading & Cloud Delivery',
                  desc: 'Within 48 hours, receive a private download gallery formatted for MLS, print brochures, Elementor websites, and vertical social reels.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-5 py-6">
                  <span className="font-mono text-sm font-semibold text-[#1AA8E8] tabular-nums pt-0.5">
                    {item.step}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quote Request & Contact Form */}
      <section id="quote" className="border-b border-white/10 bg-[#090B0E]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className={`grid gap-12 ${embeddedMobile ? 'grid-cols-1' : 'lg:grid-cols-12'}`}>
            {/* Left Direct Info */}
            <div className={`${embeddedMobile ? '' : 'lg:col-span-5'} space-y-6`}>
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-[#1AA8E8] uppercase">Request a Quote</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white" style={{ textWrap: 'balance' }}>
                  Schedule your flight or ask about custom coverage.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Share your property address or project goals below. We confirm airspace clearance and send clear,
                transparent flat-rate pricing the same business day.
              </p>

              <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-center gap-3 text-slate-200">
                  <Mail className="h-4 w-4 text-[#1AA8E8] shrink-0" />
                  <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-[#1AA8E8] transition-colors">
                    {BRAND_INFO.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-200">
                  <Globe className="h-4 w-4 text-[#1AA8E8] shrink-0" />
                  <span>{BRAND_INFO.website}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-200">
                  <MapPin className="h-4 w-4 text-[#1AA8E8] shrink-0" />
                  <span>{BRAND_INFO.serviceArea}</span>
                </div>
              </div>
            </div>

            {/* Right Quote Form */}
            <div className={`${embeddedMobile ? '' : 'lg:col-span-7'}`}>
              <div className="rounded-2xl border border-white/10 bg-[#11151B] p-6 sm:p-8">
                {submittedQuote ? (
                  <div className="space-y-5 py-4">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6 shrink-0" />
                      <h3 className="font-display text-xl font-semibold text-white">
                        Quote Request Prepared for {BRAND_INFO.owner}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Thank you, <strong className="text-white">{submittedQuote.name}</strong>. Your inquiry for{' '}
                      <strong className="text-white">{submittedQuote.serviceType}</strong> in{' '}
                      <strong className="text-white">{submittedQuote.location}</strong> ({submittedQuote.timeline}) is
                      ready. Click below to send it directly via your email client, or copy the details.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1AA8E8] px-5 py-3 text-sm font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        Send Email to {BRAND_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedQuote(null)}
                        className="rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} noValidate className="space-y-5">
                    {formError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                      >
                        {formError}
                      </div>
                    )}

                    <div className={`grid gap-4 ${embeddedMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                      <div className="space-y-1.5">
                        <label htmlFor="quote-name" className="block text-xs font-medium text-slate-300">
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#1AA8E8] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-email" className="block text-xs font-medium text-slate-300">
                          Email Address *
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#1AA8E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className={`grid gap-4 ${embeddedMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                      <div className="space-y-1.5">
                        <label htmlFor="quote-service" className="block text-xs font-medium text-slate-300">
                          Service Needed
                        </label>
                        <select
                          id="quote-service"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white focus:border-[#1AA8E8] focus:outline-none"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.number} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-location" className="block text-xs font-medium text-slate-300">
                          Property Address or Town *
                        </label>
                        <input
                          id="quote-location"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g., Madison, CT"
                          className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#1AA8E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className={`grid gap-4 ${embeddedMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                      <div className="space-y-1.5">
                        <label htmlFor="quote-phone" className="block text-xs font-medium text-slate-300">
                          Phone Number (Optional)
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(860) 555-0142"
                          className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#1AA8E8] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="quote-timeline" className="block text-xs font-medium text-slate-300">
                          Preferred Shoot Window
                        </label>
                        <select
                          id="quote-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white focus:border-[#1AA8E8] focus:outline-none"
                        >
                          <option value="This Week">This Week (Urgent)</option>
                          <option value="Within 2 Weeks">Within 2 Weeks</option>
                          <option value="This Month">This Month</option>
                          <option value="Ongoing Monthly Progress">Ongoing Monthly Progress</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="quote-notes" className="block text-xs font-medium text-slate-300">
                        Project Notes &amp; Deliverables
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us if you need stills, 4K video, roof inspection angles, or twilight shots..."
                        className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#1AA8E8] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-slate-400">
                        Typical turnaround: 48 hours · FAA Part 107 Insured
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1AA8E8] px-6 py-3 text-sm font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors cursor-pointer"
                      >
                        Request Quote
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Website Footer */}
      <footer className="bg-[#090B0E] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-white">{BRAND_INFO.businessName}</p>
            <p className="text-xs text-slate-400">
              {BRAND_INFO.tagline} · {BRAND_INFO.credentials}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
            <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-white transition-colors">
              {BRAND_INFO.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{BRAND_INFO.website}</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} {BRAND_INFO.businessName}</span>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Portfolio Photos */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#11151B]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 text-white hover:bg-[#1AA8E8] hover:text-[#090B0E] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full bg-black">
              <ImageWithFallback
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-[#1AA8E8] font-medium">{lightboxItem.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{lightboxItem.cameraSpec}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{lightboxItem.title}</h3>
                <p className="text-sm text-slate-300">{lightboxItem.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const title = lightboxItem.categoryLabel;
                  setLightboxItem(null);
                  handleSelectServiceForQuote(title);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1AA8E8] px-4 py-2.5 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Similar Shoot
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
