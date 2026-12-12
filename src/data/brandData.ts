import heroAerialImg from '../assets/images/hero_aerial_estate_1797063927400.jpg';
import portfolioRealEstateImg from '../assets/images/portfolio_real_estate_1797063927294.jpg';
import portfolioGolfResortImg from '../assets/images/portfolio_golf_resort_1797063928125.jpg';
import portfolioConstructionImg from '../assets/images/portfolio_construction_site_1797063927469.jpg';

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  applications: string;
  deliverables: string;
  category: 'real-estate' | 'recreation' | 'inspection' | 'construction' | 'events';
}

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  category: 'real-estate' | 'resorts' | 'inspections';
  categoryLabel: string;
  imageUrl: string;
  altitude: string;
  resolution: string;
  cameraSpec: string;
  description: string;
}

export const BRAND_INFO = {
  businessName: 'Nutmeg Aerial Media',
  shortName: 'NUTMEG',
  subName: 'AERIAL MEDIA',
  tagline: 'Perspective Elevated',
  owner: 'Gerry Bagley',
  title: 'Owner | FAA Certified Remote Pilot',
  credentials: 'FAA Certified · Fully Insured',
  credentialsAlt: 'Licensed & Insured',
  website: 'nutmegaerialmedia.com',
  websiteUrl: 'https://nutmegaerialmedia.com',
  email: 'gerry@nutmegaerialmedia.com',
  phone: '',
  serviceArea: 'Connecticut & Southern New England',
  colors: [
    { name: 'Electric Sky', hex: '#1AA8E8', usage: 'Primary Accent, Drone Rotors & Highlights' },
    { name: 'Deep Cobalt', hex: '#0B4B9E', usage: 'Secondary Brand Mark & Structural Rules' },
    { name: 'Obsidian Slate', hex: '#090B0E', usage: 'Primary Dark Canvas & Print Surfaces' },
    { name: 'Surface Charcoal', hex: '#12161C', usage: 'Elevated Containers & Card Framing' },
    { name: 'Crisp White', hex: '#F8FAFC', usage: 'Primary Typography & Light Print Base' },
  ],
} as const;

export const HERO_MEDIA = {
  imageUrl: heroAerialImg,
  alt: 'Golden hour aerial drone view over a coastal New England residential estate and shoreline',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Private Homes & Real Estate',
    summary:
      'Elevated architectural photography and smooth 4K gimbal flythroughs that showcase acreage, roofline geometry, water access, and neighborhood context for residential and commercial listings.',
    applications: 'Private Homes · Residential & Commercial Real Estate',
    deliverables: '25–40 HDR Stills · 60s Branded Property Reel · MLS-Ready Crops',
    category: 'real-estate',
  },
  {
    number: '02',
    title: 'Golf Courses, Ski Resorts & Recreation',
    summary:
      'Sweeping fairway overviews, hole-by-hole flyovers, mountain trail maps, and waterfront recreation reels designed to convert seasonal guests and club memberships.',
    applications: 'Golf Courses · Ski Resorts · Recreation',
    deliverables: 'Hole-by-Hole Flyovers · Seasonal Resort Promo · High-Res Print Panoramas',
    category: 'recreation',
  },
  {
    number: '03',
    title: 'Property & Roof Inspections',
    summary:
      'Safe, non-invasive close-range visual documentation of steep roofs, chimneys, solar arrays, commercial HVAC systems, and storm-affected exteriors without scaffolding or ladders.',
    applications: 'Property & Roof Inspections',
    deliverables: '48MP Detail Stills · Annotated Coverage Map · Same-Week Turnaround',
    category: 'inspection',
  },
  {
    number: '04',
    title: 'Construction Progress & Agriculture',
    summary:
      'Repeatable waypoint flight paths for monthly stakeholder updates, earthwork milestones, site logistics, and broad-acreage agricultural crop and drainage overviews.',
    applications: 'Construction Progress · Agriculture',
    deliverables: 'Waypoint Progress Series · Orthographic Site Views · Time-Lapse Compilations',
    category: 'construction',
  },
  {
    number: '05',
    title: 'Special Events & Promotional Media',
    summary:
      'Dynamic aerial cinematography for outdoor festivals, charity tournaments, maritime regattas, and local business promotional campaigns crafted for web and social distribution.',
    applications: 'Special Events · Promotional Media',
    deliverables: '4K/60fps Master Edit · Vertical & Widescreen Cuts · Color-Graded Stills',
    category: 'events',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'coastal-estate',
    title: 'Long Island Sound Coastal Estate',
    location: 'Madison, CT',
    category: 'real-estate',
    categoryLabel: 'Residential Real Estate',
    imageUrl: heroAerialImg,
    altitude: '185 ft AGL',
    resolution: '48 MP RAW · 4K/60',
    cameraSpec: '24mm f/2.8 · Golden Hour',
    description:
      'Twilight coastal listing showcase highlighting shoreline frontage, guest house layout, and infinity pool orientation.',
  },
  {
    id: 'litchfield-modern',
    title: 'Litchfield Hills Modern Residence',
    location: 'Washington, CT',
    category: 'real-estate',
    categoryLabel: 'Private Homes & Estates',
    imageUrl: portfolioRealEstateImg,
    altitude: '140 ft AGL',
    resolution: '48 MP HDR · 4K/60',
    cameraSpec: '24mm f/2.8 · 1/400s',
    description:
      'Architectural 45-degree capture emphasizing stone masonry, private drive approach, and surrounding wooded acreage.',
  },
  {
    id: 'fairway-club',
    title: 'Championship Fairway & Clubhouse',
    location: 'Farmington Valley, CT',
    category: 'resorts',
    categoryLabel: 'Golf Courses & Resorts',
    imageUrl: portfolioGolfResortImg,
    altitude: '220 ft AGL',
    resolution: '48 MP · 4K/60 Flyover',
    cameraSpec: '24mm f/4.0 · Morning Light',
    description:
      'Signature par-4 hole overview produced for member recruitment, tournament digital yardage guides, and website hero banners.',
  },
  {
    id: 'commercial-build',
    title: 'Commercial Steel Frame & Roof Survey',
    location: 'Hartford County, CT',
    category: 'inspections',
    categoryLabel: 'Construction & Inspections',
    imageUrl: portfolioConstructionImg,
    altitude: '260 ft AGL',
    resolution: '48 MP Orthographic',
    cameraSpec: '24mm f/5.6 · 1/1000s',
    description:
      'Scheduled bi-weekly waypoint documentation tracking steel erection, adjacent flat-roof membrane condition, and site staging.',
  },
];

export const PROOF_METRICS = [
  { label: 'Airspace Authority', value: 'FAA Part 107', detail: 'Certified Remote Pilot' },
  { label: 'Capture Standard', value: '4K / 60fps', detail: '48MP RAW Aerial Stills' },
  { label: 'Media Delivery', value: '48 Hours', detail: 'Color-Graded & Web-Ready' },
  { label: 'Commercial Coverage', value: 'Fully Insured', detail: 'Residential & Commercial Sites' },
] as const;

export function buildElementorTemplateJson() {
  return {
    title: 'Nutmeg Aerial Media — One-Page Website',
    type: 'page',
    version: '0.4',
    page_settings: {
      template: 'elementor_canvas',
      background_background: 'classic',
      background_color: '#090B0E',
    },
    content: [
      {
        id: 'nutmeg-hero-container',
        elType: 'container',
        settings: {
          content_width: 'boxed',
          min_height: { unit: 'vh', size: 82 },
          flex_direction: 'column',
          flex_justify_content: 'center',
          background_background: 'classic',
          background_color: '#090B0E',
          background_overlay_background: 'gradient',
          background_overlay_color: 'rgba(9,11,14,0.88)',
          background_overlay_color_b: 'rgba(9,11,14,0.45)',
          padding: { unit: 'px', top: '96', right: '32', bottom: '96', left: '32', isLinked: false },
        },
        elements: [
          {
            id: 'nutmeg-hero-kicker',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: 'FAA PART 107 CERTIFIED · FULLY INSURED · NUTMEGAERIALMEDIA.COM',
              header_size: 'p',
              title_color: '#1AA8E8',
              typography_font_family: 'Plus Jakarta Sans',
              typography_font_size: { unit: 'px', size: 13 },
              typography_font_weight: '600',
              typography_letter_spacing: { unit: 'px', size: 1.5 },
            },
          },
          {
            id: 'nutmeg-hero-h1',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: 'Perspective Elevated. Commercial & Residential Aerial Media.',
              header_size: 'h1',
              title_color: '#F8FAFC',
              typography_font_family: 'Outfit',
              typography_font_size: { unit: 'px', size: 56 },
              typography_font_weight: '700',
              typography_line_height: { unit: 'em', size: 1.08 },
            },
          },
          {
            id: 'nutmeg-hero-sub',
            elType: 'widget',
            widgetType: 'text-editor',
            settings: {
              editor:
                '<p>High-resolution 4K aerial videography and 48MP photography for Connecticut real estate, golf courses, resorts, construction sites, and property inspections.</p>',
              text_color: '#CBD5E1',
              typography_font_family: 'Plus Jakarta Sans',
              typography_font_size: { unit: 'px', size: 18 },
            },
          },
          {
            id: 'nutmeg-hero-cta',
            elType: 'widget',
            widgetType: 'button',
            settings: {
              text: 'Request a Quote',
              link: { url: '#quote' },
              background_color: '#1AA8E8',
              button_text_color: '#090B0E',
              typography_font_family: 'Plus Jakarta Sans',
              typography_font_weight: '700',
              border_radius: { unit: 'px', top: '8', right: '8', bottom: '8', left: '8', isLinked: true },
              text_padding: { unit: 'px', top: '14', right: '28', bottom: '14', left: '28', isLinked: false },
            },
          },
        ],
      },
      {
        id: 'nutmeg-services-container',
        elType: 'container',
        settings: {
          _element_id: 'services',
          content_width: 'boxed',
          background_background: 'classic',
          background_color: '#0E1217',
          padding: { unit: 'px', top: '88', right: '32', bottom: '88', left: '32', isLinked: false },
        },
        elements: [
          {
            id: 'nutmeg-services-heading',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: 'Aerial Photography & Videography Services',
              header_size: 'h2',
              title_color: '#F8FAFC',
              typography_font_family: 'Outfit',
              typography_font_size: { unit: 'px', size: 36 },
              typography_font_weight: '700',
            },
          },
          ...SERVICES.map((svc, idx) => ({
            id: `nutmeg-service-${idx + 1}`,
            elType: 'container',
            settings: {
              border_border: 'solid',
              border_width: { unit: 'px', top: '0', right: '0', bottom: '1', left: '0', isLinked: false },
              border_color: 'rgba(255,255,255,0.1)',
              padding: { unit: 'px', top: '24', right: '0', bottom: '24', left: '0', isLinked: false },
            },
            elements: [
              {
                id: `nutmeg-service-title-${idx + 1}`,
                elType: 'widget',
                widgetType: 'heading',
                settings: {
                  title: `${svc.number}. ${svc.title}`,
                  header_size: 'h3',
                  title_color: '#1AA8E8',
                  typography_font_family: 'Outfit',
                  typography_font_size: { unit: 'px', size: 22 },
                },
              },
              {
                id: `nutmeg-service-desc-${idx + 1}`,
                elType: 'widget',
                widgetType: 'text-editor',
                settings: {
                  editor: `<p>${svc.summary}</p><p><strong>Focus:</strong> ${svc.applications} — <strong>Deliverables:</strong> ${svc.deliverables}</p>`,
                  text_color: '#CBD5E1',
                },
              },
            ],
          })),
        ],
      },
      {
        id: 'nutmeg-contact-container',
        elType: 'container',
        settings: {
          _element_id: 'quote',
          content_width: 'boxed',
          background_background: 'classic',
          background_color: '#090B0E',
          padding: { unit: 'px', top: '88', right: '32', bottom: '88', left: '32', isLinked: false },
        },
        elements: [
          {
            id: 'nutmeg-contact-heading',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: 'Request an Aerial Media Quote',
              header_size: 'h2',
              title_color: '#F8FAFC',
              typography_font_family: 'Outfit',
              typography_font_size: { unit: 'px', size: 36 },
            },
          },
          {
            id: 'nutmeg-contact-details',
            elType: 'widget',
            widgetType: 'text-editor',
            settings: {
              editor:
                '<p><strong>Gerry Bagley</strong> — Owner | FAA Certified Remote Pilot (Licensed &amp; Insured)<br/>Web: nutmegaerialmedia.com &nbsp;|&nbsp; Email: gerry@nutmegaerialmedia.com</p>',
              text_color: '#94A3B8',
            },
          },
          {
            id: 'nutmeg-quote-form-widget',
            elType: 'widget',
            widgetType: 'form',
            settings: {
              form_name: 'Nutmeg Aerial Quote Request',
              button_text: 'Send Quote Request',
              button_background_color: '#1AA8E8',
              button_text_color: '#090B0E',
              email_to: 'gerry@nutmegaerialmedia.com',
              email_subject: 'New Aerial Media Quote Request — nutmegaerialmedia.com',
            },
          },
        ],
      },
    ],
  };
}

export const ELEMENTOR_GLOBAL_CSS = `/* Nutmeg Aerial Media — Elementor Global Styles */
:root {
  --nutmeg-obsidian: #090B0E;
  --nutmeg-surface: #11151B;
  --nutmeg-sky: #1AA8E8;
  --nutmeg-cobalt: #0B4B9E;
  --nutmeg-text: #F8FAFC;
  --nutmeg-muted: #94A3B8;
}

body.elementor-page {
  background-color: var(--nutmeg-obsidian);
  color: var(--nutmeg-text);
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.nutmeg-btn-primary .elementor-button {
  background-color: var(--nutmeg-sky);
  color: var(--nutmeg-obsidian);
  font-weight: 700;
  border-radius: 8px;
  transition: transform 0.18s ease, background-color 0.18s ease;
}

.nutmeg-btn-primary .elementor-button:hover {
  background-color: #38BDF8;
  transform: translateY(-1px);
}`;
