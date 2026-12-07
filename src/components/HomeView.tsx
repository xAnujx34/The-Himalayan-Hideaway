import React, { Suspense, lazy, useState } from 'react';
import {
  Armchair,
  ArrowDown,
  Bath,
  BedDouble,
  ChevronDown,
  Compass,
  Droplets,
  Flame,
  Home,
  MapPin,
  Mountain,
  Navigation,
  PanelTop,
  ParkingSquare,
  Soup,
  Trees,
  Users,
  Utensils,
  Wifi,
  X,
} from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';
import { ROOMS, RoomId, formatINR } from '../data/rooms';
import {
  AMENITIES,
  EXPERIENCES,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  NEARBY_ATTRACTIONS,
  SAMPLE_TESTIMONIALS,
} from '../data/siteContent';
import { BookingEnquiryBar, EnquiryDraft } from './BookingEnquiryBar';
import { ExperienceIllustration } from './ExperienceIllustration';
import { ResilientImage } from './ResilientImage';

const GalleryLightbox = lazy(() => import('./GalleryLightbox'));

interface HomeViewProps {
  draft: EnquiryDraft;
  onChangeDraft: (next: EnquiryDraft) => void;
  onOpenRoomDetails: (roomId: RoomId) => void;
  onOpenBookingEnquiry: (roomId?: RoomId, overrideDraft?: EnquiryDraft) => void;
}

function renderRoomAmenityIcon(
  icon: 'group' | 'bed' | 'window' | 'bath' | 'wifi' | 'balcony' | 'mountain' | 'utensils' | 'home' | 'sofa' | 'trees' | 'droplets'
) {
  const cls = 'w-4 h-4 text-tertiary shrink-0';
  switch (icon) {
    case 'group':
      return <Users className={cls} aria-hidden="true" />;
    case 'bed':
      return <BedDouble className={cls} aria-hidden="true" />;
    case 'window':
      return <PanelTop className={cls} aria-hidden="true" />;
    case 'bath':
      return <Bath className={cls} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'balcony':
      return <Armchair className={cls} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'home':
      return <Home className={cls} aria-hidden="true" />;
    case 'sofa':
      return <Armchair className={cls} aria-hidden="true" />;
    case 'trees':
      return <Trees className={cls} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
  }
}

function renderGeneralAmenityIcon(
  icon: 'wifi' | 'mountain' | 'utensils' | 'parking' | 'flame' | 'armchair' | 'droplets' | 'compass'
) {
  const cls = 'w-6 h-6 text-tertiary';
  switch (icon) {
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Soup className={cls} aria-hidden="true" />;
    case 'parking':
      return <ParkingSquare className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'armchair':
      return <Armchair className={cls} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export const HomeView: React.FC<HomeViewProps> = React.memo(
  ({ draft, onChangeDraft, onOpenRoomDetails, onOpenBookingEnquiry }) => {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [openFaqId, setOpenFaqId] = useState<string>('checkin-checkout');
    const [directionsOpen, setDirectionsOpen] = useState(false);

    const scrollToSection = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return (
      <main className="flex-1 flex flex-col">
        {/* 1. HERO SECTION & 2. BOOKING ENQUIRY BAR */}
        <section className="relative min-h-[680px] lg:min-h-[760px] flex flex-col justify-between bg-deep-forest-green text-warm-ivory overflow-hidden">
          <ResilientImage
            asset="hero-cottage"
            sizes="100vw"
            alt="Stone and timber cottage of The Himalayan Hideaway nestled among misty deodar pines in Mussoorie"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            fallbackTitle={propertyConfig.propertyName}
            pictureClassName="contents"
            className="absolute inset-0 w-full h-full object-cover"
          />
        <div
          className="absolute inset-0 bg-gradient-to-t from-deep-forest-green/90 via-deep-forest-green/65 to-deep-forest-green/55"
          aria-hidden="true"
        />

        {/* Hero Editorial Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl flex flex-col gap-5 sm:gap-6 animate-hero-enter">
            <span className="font-label text-xs font-semibold uppercase tracking-widest text-warm-sand">
              {propertyConfig.tagline} · {propertyConfig.locationLabel}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-warm-ivory text-balance">
              Somewhere Between the Clouds and Calm.
            </h1>
            <p className="font-body text-base sm:text-lg leading-relaxed text-warm-ivory/90 max-w-xl text-pretty">
              A peaceful mountain retreat where slow mornings, fresh air and unforgettable views await.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#rooms"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('rooms');
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-warm-ivory text-deep-forest-green rounded-sm border border-warm-ivory hover:bg-warm-sand transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
              >
                Explore Our Rooms
              </a>
              <a
                href="#our-stay"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('our-stay');
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-deep-forest-green/70 text-warm-ivory rounded-sm border border-warm-ivory/70 hover:bg-deep-forest-green transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
              >
                Discover the Hideaway
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator + Floating Booking Enquiry Bar */}
        <div
          id="enquiry-section"
          className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10 flex flex-col gap-4 animate-hero-enter-delayed"
        >
          <a
            href="#our-stay"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('our-stay');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 text-warm-sand hover:text-warm-ivory transition-colors w-fit"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-xs font-medium uppercase tracking-widest">
              Scroll to explore
            </span>
          </a>

          <BookingEnquiryBar
            draft={draft}
            onChangeDraft={onChangeDraft}
            onProceedToForm={(validatedDraft) => onOpenBookingEnquiry(undefined, validatedDraft)}
          />
        </div>
      </section>

      {/* 3. WELCOME SECTION */}
      <section id="our-stay" className="cv-auto py-16 lg:py-20 bg-surface border-b border-outline-variant scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <figure className="border border-outline-variant rounded-md overflow-hidden bg-surface-container-low">
              <ResilientImage
                asset="welcome-veranda"
                sizes="(max-width: 1023px) 100vw, 50vw"
                alt="Warm timber veranda overlooking misty Mussoorie hills with morning ginger tea"
                loading="lazy"
                fallbackTitle="Morning Veranda"
                className="w-full aspect-[4/3] object-cover"
              />
            </figure>
          </div>

          <div className="lg:col-span-6 lg:pl-6 flex flex-col gap-5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
              Our Sanctuary in Mussoorie
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold leading-tight text-on-surface text-balance">
              A Quiet Home Above the Mist
            </h2>
            <div className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-base sm:text-lg leading-relaxed text-on-surface-variant text-pretty">
                Tucked along a cedar-shaded ridge in Mussoorie, The Himalayan Hideaway was conceived as an antidote to hurried travel. Here, mornings begin with birdsong and drifting valley fog rather than schedules.
              </p>
              <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant text-pretty">
                With only three thoughtfully appointed accommodations, stone-built hearths, and home-cooked Garhwali hospitality, every stay feels personal, unhurried, and deeply connected to the mountains.
              </p>
            </div>
            <div className="pt-5 border-t border-outline-variant grid grid-cols-3 gap-4 sm:gap-8">
              <div>
                <p className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface tabular-nums">3</p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant">Private Retreats</p>
              </div>
              <div>
                <p className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">Mussoorie</p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant">Uttarakhand, India</p>
              </div>
              <div>
                <p className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">Year-Round</p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant">Himalayan Hospitality</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROOM COLLECTION */}
      <section
        id="rooms"
        className="cv-auto py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                The Collection
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold leading-tight text-on-surface text-balance">
                Three Intimate Mountain Stays
              </h2>
            </div>
            <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md text-pretty">
              Each space is shaped in natural timber, warm stone, and handwoven textiles to frame the ever-changing Himalayan light.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ROOMS.map((room) => (
              <article
                key={room.id}
                className="h-full bg-surface border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <ResilientImage
                    asset={room.images[0].asset}
                    sizes="(max-width: 1023px) 100vw, 33vw"
                    alt={room.images[0].alt}
                    loading="lazy"
                    fallbackTitle={room.name}
                    className="w-full aspect-[4/3] object-cover border-b border-outline-variant"
                  />
                  <div className="p-6 flex flex-col gap-4">
                    <header className="flex flex-col gap-1">
                      <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                        {room.shortLabel}
                      </span>
                      <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
                        {room.name}
                      </h3>
                      <p className="font-title text-base font-semibold text-primary tabular-nums">
                        Starting from {formatINR(room.startingRate)}/night
                      </p>
                    </header>

                    <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant text-pretty">
                      {room.shortDescription}
                    </p>

                    <ul className="flex flex-col gap-2 pt-3 border-t border-outline-variant text-xs sm:text-sm text-on-surface-variant">
                      {room.amenities.slice(0, 5).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2.5">
                          {renderRoomAmenityIcon(item.icon)}
                          <span>{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="p-6 pt-4 border-t border-outline-variant flex items-center gap-3">
                  <a
                    href={`/?view=room&room=${room.id}`}
                    aria-label={`View details for ${room.name}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenRoomDetails(room.id);
                    }}
                    className="flex-1 text-center px-4 py-2.5 border border-primary text-primary rounded-sm hover:bg-surface-container-low transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
                  >
                    View Details
                  </a>
                  <a
                    href={`/?view=enquiry&room=${room.id}`}
                    aria-label={`Enquire now for ${room.name}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenBookingEnquiry(room.id);
                    }}
                    className="flex-1 text-center px-4 py-2.5 bg-primary text-on-primary rounded-sm border border-primary hover:bg-secondary transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
                  >
                    Enquire Now
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AMENITIES */}
      <section className="cv-auto py-16 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
              Thoughtful Comforts
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface text-balance">
              Everything You Need, Nothing Unnecessary
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-outline-variant">
            {AMENITIES.map((amenity) => (
              <div
                key={amenity.id}
                className="p-5 sm:p-6 border-r border-b border-outline-variant flex flex-col gap-3 bg-surface hover:bg-surface-container-low transition-colors duration-150"
              >
                {renderGeneralAmenityIcon(amenity.icon)}
                <h3 className="font-title text-sm sm:text-base font-semibold text-on-surface">
                  {amenity.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPERIENCES (Alternating Editorial Layout) */}
      <section
        id="experiences"
        className="cv-auto py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
              Life at the Hideaway
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface">
              Unhurried Mountain Experiences
            </h2>
          </div>

          <div className="flex flex-col gap-12 lg:gap-16">
            {EXPERIENCES.map((exp, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    {exp.visualType === 'photo' && exp.asset ? (
                      <ResilientImage
                        asset={exp.asset}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        alt={exp.imageAlt || exp.title}
                        loading="lazy"
                        fallbackTitle={exp.title}
                        className="w-full aspect-[4/3] object-cover rounded-md border border-outline-variant"
                      />
                    ) : (
                      <ExperienceIllustration
                        variant={exp.illustrationKey || 'nature-walk'}
                      />
                    )}
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col gap-3 ${
                      isReversed ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'
                    }`}
                  >
                    <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                      {exp.kicker}
                    </span>
                    <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
                      {exp.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant max-w-prose text-pretty">
                      {exp.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ASYMMETRIC PHOTO GALLERY + LIGHTBOX */}
      <section
        id="gallery"
        className="cv-auto py-16 lg:py-20 bg-surface border-b border-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                Visual Journal
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface">
                Moments Around the Hideaway
              </h2>
            </div>
            <p className="font-body text-xs sm:text-sm text-on-surface-variant">
              Select any photograph to open the fullscreen gallery view.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`${item.colSpanClass} group relative overflow-hidden rounded-md border border-outline-variant text-left cursor-pointer bg-surface-container-low`}
              >
                <div className="overflow-hidden">
                  <ResilientImage
                    asset={item.asset}
                    sizes={item.sizes}
                    alt={item.alt}
                    loading="lazy"
                    fallbackTitle={item.label}
                    className={`w-full ${item.heightClass} object-cover transition-transform duration-300 group-hover:scale-[1.02]`}
                  />
                </div>
                <span className="block px-4 py-2.5 bg-surface-container-low border-t border-outline-variant font-label text-xs font-semibold uppercase tracking-wider text-on-surface">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ILLUSTRATIVE SAMPLE TESTIMONIALS */}
      <section className="cv-auto py-16 lg:py-20 bg-surface-container-high border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-primary">
                Illustrative Sample Guest Experiences
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface">
                Notes from the Guestbook
              </h2>
            </div>
            <p className="font-body text-xs sm:text-sm text-on-surface-variant">
              Fictional guest reflections presented as illustrative sample content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SAMPLE_TESTIMONIALS.map((testimonial) => (
              <blockquote
                key={testimonial.id}
                className="bg-surface border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-6"
              >
                <p className="font-headline text-xl sm:text-2xl font-medium leading-snug text-on-surface text-pretty">
                  {testimonial.quote}
                </p>
                <footer className="pt-4 border-t border-outline-variant">
                  <p className="font-title text-base font-semibold text-on-surface">
                    {testimonial.guestName}
                  </p>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant">
                    {testimonial.contextLabel}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LOCATION & NEARBY ATTRACTIONS */}
      <section
        id="location"
        className="cv-auto py-16 lg:py-20 bg-surface border-b border-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                Finding Us
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface">
                Mussoorie, Uttarakhand
              </h2>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-5">
              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary mb-1.5">
                  Property Address
                </p>
                <p className="font-body text-sm sm:text-base text-on-surface leading-relaxed">
                  {propertyConfig.propertyName}
                  <br />
                  {propertyConfig.addressLines.map((line, idx) => (
                    <React.Fragment key={line}>
                      {line}
                      {idx < propertyConfig.addressLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant">
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary mb-1.5">
                  Travel Assistance
                </p>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed text-pretty">
                  Our hosts can help arrange local cab transfers from Dehradun airport, railway station, or Mussoorie bus stand upon prior enquiry.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDirectionsOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-on-primary rounded-sm border border-primary hover:bg-secondary transition-colors duration-150 cursor-pointer font-label text-sm font-semibold"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </button>
            </div>

            {/* Interactive Map Placeholder */}
            <div className="bg-surface-container border border-outline-variant rounded-md p-8 flex flex-col items-center justify-center text-center gap-2 min-h-[200px]">
              <MapPin className="w-8 h-8 text-primary" aria-hidden="true" />
              <p className="font-title text-base font-semibold text-on-surface">
                Ridge Map Placeholder
              </p>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant max-w-xs">
                Exact GPS pin and arrival route shared personally upon stay confirmation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
              Nearby Attractions
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NEARBY_ATTRACTIONS.map((attraction) => (
                <article
                  key={attraction.id}
                  className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-2"
                >
                  <h3 className="font-headline text-2xl font-semibold text-on-surface">
                    {attraction.name}
                  </h3>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant text-pretty">
                    {attraction.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. ACCESSIBLE FAQ ACCORDION */}
      <section className="cv-auto py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center items-center">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
              Good to Know
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="border-t border-outline-variant divide-y divide-outline-variant">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4 sm:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer min-h-[40px]"
                  >
                    <span className="font-title text-base font-semibold text-on-surface">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${faq.id}`} className="pt-3 pr-8">
                      <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant text-pretty">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FINAL BOOKING CTA */}
      <section className="cv-auto relative min-h-[400px] sm:min-h-[460px] flex items-center justify-center text-center bg-deep-forest-green text-warm-ivory overflow-hidden">
        <ResilientImage
          asset="dusk-bonfire"
          sizes="100vw"
          alt="Cinematic Himalayan mountain ridges at dusk"
          loading="lazy"
          fallbackTitle="The Mountains Are Calling"
          pictureClassName="contents"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-deep-forest-green/75" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 py-16 flex flex-col items-center gap-5">
          <span className="font-label text-xs font-semibold uppercase tracking-widest text-warm-sand">
            {propertyConfig.propertyName}
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-warm-ivory text-balance">
            The Mountains Are Calling.
          </h2>
          <p className="font-body text-base sm:text-lg text-warm-ivory/90 text-pretty">
            Make your next escape a memorable one.
          </p>
          <a
            href="/?view=enquiry"
            onClick={(e) => {
              e.preventDefault();
              onOpenBookingEnquiry();
            }}
            className="inline-flex items-center justify-center px-7 py-3.5 bg-warm-ivory text-deep-forest-green rounded-sm border border-warm-ivory hover:bg-warm-sand transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
          >
            Plan Your Stay
          </a>
        </div>
      </section>

      {/* Compact Sticky Mobile Booking CTA (<=15% mobile viewport height together with header) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline-variant px-4 py-2.5 flex items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-col">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
            Stays from
          </span>
          <span className="font-title text-sm font-semibold text-on-surface tabular-nums">
            ₹2,499 / night
          </span>
        </div>
        <a
          href="/?view=enquiry"
          onClick={(e) => {
            e.preventDefault();
            onOpenBookingEnquiry();
          }}
          className="px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-xs font-semibold whitespace-nowrap"
        >
          Book Your Stay
        </a>
      </div>

      {/* Lazy-Loaded Gallery Lightbox (downloaded only on demand) */}
      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <GalleryLightbox
            items={GALLERY_ITEMS}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onSelectIndex={(idx) => setLightboxIndex(idx)}
          />
        </Suspense>
      )}

      {/* Directions & Arrival Info Modal */}
      {directionsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="directions-title"
          className="fixed inset-0 z-50 bg-charcoal/75 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDirectionsOpen(false);
          }}
        >
          <div className="bg-surface border border-outline-variant rounded-md max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                  Arrival &amp; Directions
                </span>
                <h2 id="directions-title" className="font-headline text-2xl font-semibold text-on-surface">
                  Reaching {propertyConfig.propertyName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDirectionsOpen(false)}
                aria-label="Close directions dialog"
                className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {propertyConfig.addressLines.join(', ')}. Detailed turn-by-turn landmark notes and a live GPS pin are shared directly by our hosts once your stay dates are confirmed.
            </p>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Need cab assistance from Dehradun Airport, Dehradun Railway Station, or Mussoorie Library Chowk? Mention your arrival details in your stay enquiry.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-outline-variant">
              <a
                href={propertyConfig.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 border border-primary text-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider hover:bg-surface-container-low"
              >
                Open Mussoorie Area Map
              </a>
              <a
                href="/?view=enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  setDirectionsOpen(false);
                  onOpenBookingEnquiry();
                }}
                className="px-4 py-2.5 bg-primary text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider hover:bg-secondary"
              >
                Request Cab Assistance
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
  }
);

HomeView.displayName = 'HomeView';
