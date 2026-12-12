import React, { useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  CreditCard,
  Download,
  Layers,
  Monitor,
  Shirt,
  Smartphone,
  Sticker,
} from 'lucide-react';
import {
  BRAND_INFO,
  buildElementorTemplateJson,
  ELEMENTOR_GLOBAL_CSS,
} from '../../data/brandData';
import {
  downloadJsonFile,
  downloadSvgAsPng,
  downloadSvgElement,
} from '../../utils/exportHelpers';
import { useTransparentHeaderLogo } from '../../utils/logoProcessor';
import { LogoVariant, NutmegLogoSvg } from '../brand/NutmegLogoSvg';
import {
  BusinessCardData,
  BusinessCardSvg,
  NutmegBumperSvg,
  NutmegDecalSvg,
} from '../brand/PrintAssets';
import { OnePageWebsite, StudioTab } from '../website/OnePageWebsite';

interface BrandStudioSectionProps {
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
}

export const BrandStudioSection: React.FC<BrandStudioSectionProps> = ({
  activeTab,
  onTabChange,
}) => {
  const headerLogoUrl = useTransparentHeaderLogo();
  // Logo Suite State
  const [logoVariant, setLogoVariant] = useState<LogoVariant>('dark');
  const [logoCompact, setLogoCompact] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const logoSvgRef = useRef<SVGSVGElement | null>(null);

  // Print & Merch State
  const [decalVariant, setDecalVariant] = useState<'dark' | 'light'>('dark');
  const [decalCutLine, setDecalCutLine] = useState(true);
  const [decalSurface, setDecalSurface] = useState<'glass' | 'case' | 'clean'>('glass');
  const [bumperVariant, setBumperVariant] = useState<'dark' | 'light'>('dark');
  const [shirtColor, setShirtColor] = useState<'black' | 'navy' | 'white'>('black');
  const [shirtPlacement, setShirtPlacement] = useState<'chest' | 'back'>('chest');
  const decalSvgRef = useRef<SVGSVGElement | null>(null);
  const bumperSvgRef = useRef<SVGSVGElement | null>(null);
  const shirtPrintSvgRef = useRef<SVGSVGElement | null>(null);

  // Business Card State
  const [cardTheme, setCardTheme] = useState<'dark' | 'light'>('dark');
  const [cardShowGuides, setCardShowGuides] = useState(true);
  const [cardData, setCardData] = useState<BusinessCardData>({
    ownerName: BRAND_INFO.owner,
    ownerTitle: BRAND_INFO.title,
    credentials: BRAND_INFO.credentials,
    website: BRAND_INFO.website,
    email: BRAND_INFO.email,
    phone: '',
    tagline: BRAND_INFO.tagline,
  });
  const cardFrontSvgRef = useRef<SVGSVGElement | null>(null);
  const cardBackSvgRef = useRef<SVGSVGElement | null>(null);

  // Elementor & Preview State
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('mobile');
  const [copiedCss, setCopiedCss] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const notifyExport = (msg: string) => {
    setExportNotice(msg);
    setTimeout(() => setExportNotice(null), 3000);
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyElementorCss = async () => {
    try {
      await navigator.clipboard.writeText(ELEMENTOR_GLOBAL_CSS);
      setCopiedCss(true);
      setTimeout(() => setCopiedCss(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const shirtFill =
    shirtColor === 'black' ? '#14181F' : shirtColor === 'navy' ? '#10213A' : '#F1F5F9';
  const shirtStroke =
    shirtColor === 'white' ? '#CBD5E1' : '#26303E';
  const shirtLogoVariant: LogoVariant = shirtColor === 'white' ? 'light' : 'dark';

  return (
    <section
      id="brand-studio"
      className="border-t border-white/15 bg-[#0C0F14] text-[#F1F5F9]"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        {/* Studio Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#1AA8E8] uppercase">
              Brand Identity, Print &amp; Web Deliverables
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nutmeg Aerial Media Brand Kit
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Inspect, customize, and export print-ready vector files for your refined logo, 5-inch circular vinyl
              decal, bumper sticker, T-shirts, business cards, and Elementor website template.
            </p>
          </div>

          {exportNotice && (
            <div
              role="status"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300"
            >
              <Check className="h-4 w-4 shrink-0" />
              <span>{exportNotice}</span>
            </div>
          )}
        </div>

        {/* Workspace Tab Bar */}
        <div
          role="tablist"
          aria-label="Brand kit deliverables"
          className="mb-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#11151B] p-1.5"
        >
          {(
            [
              { id: 'logo', label: 'Refined Logo Suite', icon: Layers },
              { id: 'print', label: '5" Decal, Bumper & T-Shirts', icon: Sticker },
              { id: 'card', label: 'Business Card Designer', icon: CreditCard },
              { id: 'elementor', label: 'Elementor & Mobile Preview', icon: Code2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1AA8E8] text-[#090B0E]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: REFINED LOGO SUITE */}
        {activeTab === 'logo' && (
          <div className="space-y-10">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Interactive Vector Master Preview */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#11151B] p-1">
                    {(
                      [
                        { id: 'dark', label: 'Primary Dark' },
                        { id: 'light', label: 'Light Document' },
                        { id: 'mono-white', label: 'Mono White' },
                        { id: 'mono-black', label: 'Mono Black' },
                      ] as const
                    ).map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setLogoVariant(v.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          logoVariant === v.id
                            ? 'bg-[#1AA8E8] text-[#090B0E]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLogoCompact((c) => !c)}
                    className="rounded-lg border border-white/15 bg-[#11151B] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#1AA8E8] transition-colors cursor-pointer"
                  >
                    Lockup: {logoCompact ? 'Compact Mark' : 'Full with Tagline'}
                  </button>
                </div>

                {/* Preview Canvas */}
                <div
                  className={`flex min-h-[340px] items-center justify-center rounded-2xl border p-8 sm:p-12 transition-colors ${
                    logoVariant === 'light' || logoVariant === 'mono-black'
                      ? 'border-slate-200 bg-white'
                      : 'border-white/10 bg-[#050608]'
                  }`}
                >
                  <div className="w-full max-w-xl">
                    <NutmegLogoSvg
                      svgRef={logoSvgRef}
                      variant={logoVariant}
                      compact={logoCompact}
                    />
                  </div>
                </div>

                {/* Export Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#11151B] p-4">
                  <div className="text-xs text-slate-300">
                    <span className="font-semibold text-white">Vector Master Ready:</span>{' '}
                    Transparent background · Scalable to billboards, shirts &amp; decals
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        downloadSvgElement(
                          logoSvgRef.current,
                          `nutmeg-aerial-logo-${logoVariant}${logoCompact ? '-compact' : ''}.svg`
                        );
                        notifyExport('Downloaded vector SVG logo');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#090B0E] px-4 py-2 text-xs font-semibold text-white hover:border-[#1AA8E8] transition-colors cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Vector SVG
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await downloadSvgAsPng(
                          logoSvgRef.current,
                          2400,
                          logoCompact ? 884 : 1112,
                          `nutmeg-aerial-logo-${logoVariant}.png`
                        );
                        notifyExport('Downloaded 2400px transparent PNG logo');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1AA8E8] px-4 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Hi-Res PNG (Transparent)
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Original Source Comparison + Color Tokens */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#11151B] p-5 space-y-3">
                  <p className="text-xs font-semibold text-[#1AA8E8] uppercase tracking-wider">
                    Source Logo Reference
                  </p>
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/aistudio/Nutmeg_Aerial_Media_Dark_Background_e9bf8a2b.jpg`}
                      alt="Original Nutmeg Aerial Media purchased logo"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Used directly in your website header, dark decals, bumper sticker, and card front—plus refined into
                    clean vector paths for light documents, monochrome stamps, and custom vinyl cuts.
                  </p>
                  <a
                    href={headerLogoUrl}
                    download="nutmeg-header-logo-transparent.png"
                    onClick={() => notifyExport('Downloaded transparent header logo PNG')}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#1AA8E8] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Transparent Header Logo PNG
                  </a>
                </div>

                {/* Color System */}
                <div className="rounded-2xl border border-white/10 bg-[#11151B] p-5 space-y-3">
                  <p className="text-xs font-semibold text-white">Brand Palette Tokens</p>
                  <div className="space-y-2">
                    {BRAND_INFO.colors.map((swatch) => (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => handleCopyHex(swatch.hex)}
                        className="flex w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#090B0E] px-3 py-2 text-left hover:border-[#1AA8E8]/60 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="h-6 w-6 rounded border border-white/20 shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">{swatch.name}</p>
                            <p className="text-[11px] text-slate-400 truncate">{swatch.usage}</p>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
                          {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 5" CIRCULAR DECAL, BUMPER STICKER & T-SHIRT APPLICATIONS */}
        {activeTab === 'print' && (
          <div className="space-y-12">
            {/* Row 1: 5" Circular Vinyl Decal + Surface Mockup */}
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      5&quot; Circular Vinyl Decal
                    </h3>
                    <p className="text-xs text-slate-400 font-mono tabular-nums">
                      5.00&quot; × 5.00&quot; Die-Cut · 0.125&quot; Bleed · 1500×1500px @ 300 DPI
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#11151B] p-1">
                    {(['dark', 'light'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setDecalVariant(v)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                          decalVariant === v
                            ? 'bg-[#1AA8E8] text-[#090B0E]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {v} Vinyl
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`flex items-center justify-center rounded-2xl border border-white/10 p-8 ${
                    decalSurface === 'glass'
                      ? 'bg-gradient-to-br from-[#1B2635] via-[#0F1722] to-[#080B10]'
                      : decalSurface === 'case'
                      ? 'bg-[#171A1F]'
                      : 'bg-[#090B0E]'
                  }`}
                >
                  <div className="w-full max-w-[340px] drop-shadow-2xl">
                    <NutmegDecalSvg
                      svgRef={decalSvgRef}
                      variant={decalVariant}
                      showCutLine={decalCutLine}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDecalCutLine((v) => !v)}
                      className="rounded-lg border border-white/15 bg-[#11151B] px-3 py-2 text-xs font-medium text-slate-200 hover:border-[#1AA8E8] cursor-pointer"
                    >
                      {decalCutLine ? 'Hide Die-Cut Guide' : 'Show Die-Cut Guide'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDecalSurface((s) =>
                          s === 'glass' ? 'case' : s === 'case' ? 'clean' : 'glass'
                        )
                      }
                      className="rounded-lg border border-white/15 bg-[#11151B] px-3 py-2 text-xs font-medium text-slate-200 hover:border-[#1AA8E8] cursor-pointer"
                    >
                      Preview: {decalSurface === 'glass' ? 'Tinted Glass' : decalSurface === 'case' ? 'Drone Case' : 'Solid'}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        downloadSvgElement(decalSvgRef.current, `nutmeg-5in-decal-${decalVariant}.svg`);
                        notifyExport('Downloaded 5" Circular Decal SVG');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151B] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#1AA8E8] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      SVG
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await downloadSvgAsPng(
                          decalSvgRef.current,
                          1500,
                          1500,
                          `nutmeg-5in-decal-300dpi-${decalVariant}.png`
                        );
                        notifyExport('Downloaded 5" Circular Decal 300 DPI PNG');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1AA8E8] px-3.5 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      300 DPI PNG
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 1 Right: T-Shirt Applications */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      T-Shirt Apparel Applications
                    </h3>
                    <p className="text-xs text-slate-400">
                      Left-Chest Pilot Crest (3.75&quot; W) &amp; Full-Back Print (11.5&quot; W)
                    </p>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#11151B] p-1">
                    <button
                      type="button"
                      onClick={() => setShirtPlacement('chest')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        shirtPlacement === 'chest'
                          ? 'bg-[#1AA8E8] text-[#090B0E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Left Chest
                    </button>
                    <button
                      type="button"
                      onClick={() => setShirtPlacement('back')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        shirtPlacement === 'back'
                          ? 'bg-[#1AA8E8] text-[#090B0E]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Full Back
                    </button>
                  </div>
                </div>

                {/* Clean Vector Garment Mockup */}
                <div className="relative flex items-center justify-center rounded-2xl border border-white/10 bg-[#090B0E] p-6">
                  <div className="relative w-full max-w-[340px]">
                    <svg viewBox="0 0 400 420" className="w-full h-auto" aria-label="T-Shirt apparel mockup">
                      {/* Crew-neck T-Shirt Silhouette */}
                      <path
                        d="M128 32 C152 54, 248 54, 272 32 L322 52 L382 128 L334 166 L300 128 L300 392 L100 392 L100 128 L66 166 L18 128 L78 52 Z"
                        fill={shirtFill}
                        stroke={shirtStroke}
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      {/* Collar Rib */}
                      {shirtPlacement === 'chest' ? (
                        <path
                          d="M136 35 C156 76, 244 76, 264 35"
                          fill="none"
                          stroke={shirtStroke}
                          strokeWidth="4"
                        />
                      ) : (
                        <path
                          d="M140 35 C165 52, 235 52, 260 35"
                          fill="none"
                          stroke={shirtStroke}
                          strokeWidth="3.5"
                        />
                      )}
                    </svg>

                    {/* Imprinted Logo Layer */}
                    {shirtPlacement === 'chest' ? (
                      <div className="absolute right-[26%] top-[27%] w-[24%]">
                        {shirtColor !== 'white' ? (
                          <img
                            src={headerLogoUrl}
                            alt="Nutmeg Aerial Media chest print"
                            className="w-full h-auto object-contain"
                          />
                        ) : (
                          <NutmegLogoSvg
                            svgRef={shirtPrintSvgRef}
                            variant={shirtLogoVariant}
                            compact
                          />
                        )}
                      </div>
                    ) : (
                      <div className="absolute left-1/2 top-[26%] w-[52%] -translate-x-1/2 text-center">
                        {shirtColor !== 'white' ? (
                          <img
                            src={headerLogoUrl}
                            alt="Nutmeg Aerial Media back print"
                            className="w-full h-auto object-contain"
                          />
                        ) : (
                          <NutmegLogoSvg
                            svgRef={shirtPrintSvgRef}
                            variant={shirtLogoVariant}
                          />
                        )}
                        <p
                          className={`mt-2 font-mono text-[9px] tracking-[0.2em] ${
                            shirtColor === 'white' ? 'text-slate-700' : 'text-slate-300'
                          }`}
                        >
                          NUTMEGAERIALMEDIA.COM
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Shirt className="h-4 w-4 text-slate-400" />
                    {(
                      [
                        { id: 'black', label: 'Obsidian' },
                        { id: 'navy', label: 'Navy' },
                        { id: 'white', label: 'White' },
                      ] as const
                    ).map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setShirtColor(col.id)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          shirtColor === col.id
                            ? 'border-[#1AA8E8] bg-[#1AA8E8]/15 text-white'
                            : 'border-white/15 bg-[#11151B] text-slate-300 hover:text-white'
                        }`}
                      >
                        {col.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      if (shirtColor !== 'white') {
                        const a = document.createElement('a');
                        a.href = headerLogoUrl;
                        a.download = `nutmeg-tshirt-${shirtPlacement}-header-logo.png`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                      } else {
                        await downloadSvgAsPng(
                          shirtPrintSvgRef.current,
                          shirtPlacement === 'chest' ? 1200 : 3450,
                          shirtPlacement === 'chest' ? 442 : 1600,
                          `nutmeg-tshirt-${shirtPlacement}-${shirtLogoVariant}.png`
                        );
                      }
                      notifyExport(`Downloaded T-shirt ${shirtPlacement} transparent print PNG`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1AA8E8] px-3.5 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export Apparel Print PNG
                  </button>
                </div>
              </div>
            </div>

            {/* Row 2: 11.5" x 3" Bumper Sticker */}
            <div className="border-t border-white/10 pt-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Vehicle Bumper Sticker
                  </h3>
                  <p className="text-xs text-slate-400 font-mono tabular-nums">
                    11.50&quot; × 3.00&quot; Weatherproof Vinyl · 3450×900px @ 300 DPI
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#11151B] p-1">
                    {(['dark', 'light'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setBumperVariant(v)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                          bumperVariant === v
                            ? 'bg-[#1AA8E8] text-[#090B0E]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      downloadSvgElement(bumperSvgRef.current, `nutmeg-bumper-sticker-${bumperVariant}.svg`);
                      notifyExport('Downloaded Bumper Sticker SVG');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151B] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#1AA8E8] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    SVG
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await downloadSvgAsPng(
                        bumperSvgRef.current,
                        3450,
                        900,
                        `nutmeg-bumper-sticker-300dpi-${bumperVariant}.png`
                      );
                      notifyExport('Downloaded Bumper Sticker 300 DPI PNG');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1AA8E8] px-3.5 py-2 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    300 DPI PNG
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#050608] p-6 sm:p-10">
                <div className="mx-auto max-w-4xl">
                  <NutmegBumperSvg svgRef={bumperSvgRef} variant={bumperVariant} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BUSINESS CARD DESIGNER (3.5" x 2.0" FRONT & BACK) */}
        {activeTab === 'card' && (
          <div className="space-y-10">
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              {/* Left Customizer Controls */}
              <div className="lg:col-span-4 space-y-5 rounded-2xl border border-white/10 bg-[#11151B] p-6">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-white">
                    Card Details &amp; Print Options
                  </h3>
                  <p className="text-xs text-slate-400 font-mono tabular-nums">
                    3.50&quot; × 2.00&quot; Trim · 3.75&quot; × 2.25&quot; Bleed (300 DPI)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex flex-1 items-center gap-1 rounded-lg border border-white/10 bg-[#090B0E] p-1">
                    {(['dark', 'light'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setCardTheme(t)}
                        className={`flex-1 rounded-md py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                          cardTheme === t
                            ? 'bg-[#1AA8E8] text-[#090B0E]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {t} Card
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setCardShowGuides((g) => !g)}
                    className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-xs font-medium text-slate-200 hover:border-[#1AA8E8] cursor-pointer"
                  >
                    {cardShowGuides ? 'Hide Guides' : 'Show Bleed'}
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label htmlFor="card-name" className="block text-slate-400 mb-1">
                      Pilot / Owner Name
                    </label>
                    <input
                      id="card-name"
                      type="text"
                      value={cardData.ownerName}
                      onChange={(e) => setCardData({ ...cardData, ownerName: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white focus:border-[#1AA8E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-title" className="block text-slate-400 mb-1">
                      Role &amp; Certification
                    </label>
                    <input
                      id="card-title"
                      type="text"
                      value={cardData.ownerTitle}
                      onChange={(e) => setCardData({ ...cardData, ownerTitle: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white focus:border-[#1AA8E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-creds" className="block text-slate-400 mb-1">
                      Insurance / License Line
                    </label>
                    <input
                      id="card-creds"
                      type="text"
                      value={cardData.credentials}
                      onChange={(e) => setCardData({ ...cardData, credentials: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white focus:border-[#1AA8E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-email" className="block text-slate-400 mb-1">
                      Email Address
                    </label>
                    <input
                      id="card-email"
                      type="email"
                      value={cardData.email}
                      onChange={(e) => setCardData({ ...cardData, email: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white focus:border-[#1AA8E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-phone" className="block text-slate-400 mb-1">
                      Phone (Optional — leave blank if omitted)
                    </label>
                    <input
                      id="card-phone"
                      type="text"
                      placeholder="e.g. (860) 555-0199"
                      value={cardData.phone}
                      onChange={(e) => setCardData({ ...cardData, phone: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white placeholder-slate-600 focus:border-[#1AA8E8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Right Front & Back Live Print Previews */}
              <div className="lg:col-span-8 space-y-8">
                {/* Front */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-display text-base font-semibold text-white">
                      Front — Brand Identity &amp; Web Address
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          downloadSvgElement(cardFrontSvgRef.current, `nutmeg-card-front-${cardTheme}.svg`);
                          notifyExport('Downloaded Business Card Front SVG');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151B] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#1AA8E8] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await downloadSvgAsPng(
                            cardFrontSvgRef.current,
                            1125,
                            675,
                            `nutmeg-card-front-300dpi-${cardTheme}.png`
                          );
                          notifyExport('Downloaded Front Card 300 DPI PNG (with bleed)');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1AA8E8] px-3 py-1.5 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        300 DPI PNG
                      </button>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-white/15 shadow-2xl">
                    <BusinessCardSvg
                      svgRef={cardFrontSvgRef}
                      side="front"
                      theme={cardTheme}
                      showGuides={cardShowGuides}
                      data={cardData}
                    />
                  </div>
                </div>

                {/* Back */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-display text-base font-semibold text-white">
                      Back — Contact Credentials &amp; Uncrowded Services Split
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          downloadSvgElement(cardBackSvgRef.current, `nutmeg-card-back-${cardTheme}.svg`);
                          notifyExport('Downloaded Business Card Back SVG');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151B] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#1AA8E8] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await downloadSvgAsPng(
                            cardBackSvgRef.current,
                            1125,
                            675,
                            `nutmeg-card-back-300dpi-${cardTheme}.png`
                          );
                          notifyExport('Downloaded Back Card 300 DPI PNG (with bleed)');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1AA8E8] px-3 py-1.5 text-xs font-semibold text-[#090B0E] hover:bg-[#38BDF8] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        300 DPI PNG
                      </button>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-white/15 shadow-2xl">
                    <BusinessCardSvg
                      svgRef={cardBackSvgRef}
                      side="back"
                      theme={cardTheme}
                      showGuides={cardShowGuides}
                      data={cardData}
                    />
                  </div>
                </div>

                {/* Reference Drafts Comparison */}
                <div className="rounded-2xl border border-white/10 bg-[#11151B] p-5 space-y-4">
                  <p className="text-xs font-semibold text-slate-300">
                    Original Drafts Consolidated into Final Two-Column Hierarchy
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="overflow-hidden rounded-lg border border-white/10 bg-black">
                      <img
                        src={`${import.meta.env.BASE_URL}assets/aistudio/card_option_2_cae0ec02.png`}
                        alt="Original card draft option 2"
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="overflow-hidden rounded-lg border border-white/10 bg-black">
                      <img
                        src={`${import.meta.env.BASE_URL}assets/aistudio/CArd_option_c841f653.png`}
                        alt="Original card draft option 1"
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ELEMENTOR EXPORT & MOBILE RESPONSIVE PREVIEW */}
        {activeTab === 'elementor' && (
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Elementor Export Actions & Guide */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#11151B] p-6 space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-white">
                    Elementor One-Page Template
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Export a pre-structured Elementor Flexbox Container JSON template styled with Nutmeg Aerial
                    Media&apos;s palette, typography, services, and quote form so you can edit every section visually in
                    WordPress.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      downloadJsonFile(
                        buildElementorTemplateJson(),
                        'nutmeg-aerial-elementor-template.json'
                      );
                      notifyExport('Downloaded nutmeg-aerial-elementor-template.json');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1AA8E8] px-5 py-3 text-sm font-semibold text-[#090B0E] hover:bg-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download Elementor Template (.json)
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyElementorCss}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#090B0E] px-5 py-3 text-sm font-semibold text-white hover:border-[#1AA8E8] transition-colors cursor-pointer"
                  >
                    {copiedCss ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    {copiedCss ? 'Copied Elementor Global CSS' : 'Copy Elementor Global CSS'}
                  </button>
                </div>

                <div className="border-t border-white/10 pt-5 space-y-3">
                  <p className="text-xs font-semibold text-[#1AA8E8] uppercase tracking-wider">
                    WordPress Import Steps
                  </p>
                  <ol className="space-y-2 text-xs leading-relaxed text-slate-300">
                    <li>
                      <strong className="text-white">01.</strong> In WordPress Admin, open{' '}
                      <span className="font-mono text-slate-200">Templates → Saved Templates → Import Templates</span>.
                    </li>
                    <li>
                      <strong className="text-white">02.</strong> Upload{' '}
                      <span className="font-mono text-slate-200">nutmeg-aerial-elementor-template.json</span> and
                      insert it onto your Home page set to <em>Elementor Canvas</em>.
                    </li>
                    <li>
                      <strong className="text-white">03.</strong> Paste the Global CSS under{' '}
                      <span className="font-mono text-slate-200">Site Settings → Custom CSS</span> and upload your
                      exported Logo SVG + Aerial photos.
                    </li>
                    <li>
                      <strong className="text-white">04.</strong> Verify the Form widget recipient is set to{' '}
                      <span className="font-mono text-slate-200">{BRAND_INFO.email}</span>.
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Right Responsive Viewport Inspector */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">
                  Live Responsive Website Check
                </p>
                <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#11151B] p-1">
                  <button
                    type="button"
                    onClick={() => setPreviewMode('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      previewMode === 'mobile'
                        ? 'bg-[#1AA8E8] text-[#090B0E]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile (390px)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      previewMode === 'desktop'
                        ? 'bg-[#1AA8E8] text-[#090B0E]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    Desktop Scroll
                  </button>
                </div>
              </div>

              <div className="flex justify-center rounded-2xl border border-white/10 bg-[#050608] p-4 sm:p-6">
                <div
                  className={`overflow-y-auto overflow-x-hidden rounded-xl border border-white/15 bg-[#090B0E] transition-all ${
                    previewMode === 'mobile' ? 'w-full max-w-[390px] h-[640px]' : 'w-full h-[640px]'
                  }`}
                >
                  <OnePageWebsite
                    embeddedMobile={previewMode === 'mobile'}
                    onJumpToStudio={onTabChange}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
