import React, { useEffect, useState } from 'react';
import {
  Armchair,
  Bath,
  BedDouble,
  Clock,
  Droplets,
  Home,
  Moon,
  Mountain,
  PanelTop,
  Trees,
  Users,
  Utensils,
  Wifi,
  Wind,
} from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';
import { ROOMS, RoomData, RoomId, formatINR, getRoomById } from '../data/rooms';
import { ResilientImage } from './ResilientImage';

interface RoomDetailsViewProps {
  selectedRoomId: RoomId;
  onSelectRoomId: (roomId: RoomId) => void;
  onEnquireForRoom: (roomId: RoomId) => void;
}

function renderDetailAmenityIcon(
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

export const RoomDetailsView: React.FC<RoomDetailsViewProps> = ({
  selectedRoomId,
  onSelectRoomId,
  onEnquireForRoom,
}) => {
  const room: RoomData = getRoomById(selectedRoomId) || ROOMS[2];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [selectedRoomId]);

  const orderedTabs: RoomData[] = [
    ROOMS.find((r) => r.id === 'cottage')!,
    ROOMS.find((r) => r.id === 'pinewood')!,
    ROOMS.find((r) => r.id === 'valley')!,
  ];

  const mainPhoto = room.images[activePhotoIndex] || room.images[0];
  const secondaryPhotos = room.images
    .map((img, idx) => ({ img, idx }))
    .filter(({ idx }) => idx !== activePhotoIndex);

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-8">
      {/* Room Switcher Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
        <nav className="flex flex-wrap items-center gap-2" aria-label="Switch room view">
          {orderedTabs.map((tabRoom) => {
            const isSelected = tabRoom.id === room.id;
            return (
              <a
                key={tabRoom.id}
                href={`/?view=room&room=${tabRoom.id}`}
                aria-current={isSelected ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectRoomId(tabRoom.id);
                }}
                className={`px-4 py-2 rounded-sm font-label text-xs font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-primary text-on-primary border border-primary'
                    : 'border border-outline-variant text-on-surface hover:border-primary bg-surface'
                }`}
              >
                {tabRoom.name}
              </a>
            );
          })}
        </nav>
        <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
          {propertyConfig.locationLabel}
        </span>
      </div>

      {/* Room Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8 flex flex-col gap-2">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
            {room.subtitle}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-on-surface">
            {room.name}
          </h1>
        </div>
        <div className="lg:col-span-4 lg:text-right flex flex-col gap-1">
          <span className="font-label text-xs font-medium uppercase tracking-widest text-on-surface-variant">
            Starting Tariff
          </span>
          <p className="font-headline text-3xl sm:text-4xl font-semibold text-primary tabular-nums">
            {formatINR(room.startingRate)} / night
          </p>
        </div>
      </div>

      {/* Photo Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-8 relative">
          <ResilientImage
            asset={mainPhoto.asset}
            sizes="(max-width: 767px) 100vw, 66vw"
            alt={mainPhoto.alt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            fallbackTitle={room.name}
            className="w-full h-[280px] sm:h-[420px] object-cover rounded-md border border-outline-variant"
          />
          <p className="mt-2 font-body text-xs text-on-surface-variant">
            {mainPhoto.caption} · Select any side photograph to inspect another view.
          </p>
        </div>
        <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-4">
          {secondaryPhotos.map(({ img, idx }) => (
            <button
              key={img.caption}
              type="button"
              onClick={() => setActivePhotoIndex(idx)}
              className="group text-left rounded-md overflow-hidden border border-outline-variant hover:border-primary transition-colors cursor-pointer bg-surface-container-low"
            >
              <ResilientImage
                asset={img.asset}
                sizes="(max-width: 767px) 50vw, 33vw"
                alt={img.alt}
                loading="lazy"
                fallbackTitle={img.caption}
                className="w-full h-[140px] md:h-[200px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Split: Story + Amenities + Policies vs. Sticky Enquiry Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
              About This Sanctuary
            </h2>
            <p className="font-body text-base sm:text-lg leading-relaxed text-on-surface-variant max-w-prose text-pretty">
              {room.fullDescription}
            </p>
          </section>

          <section className="flex flex-col gap-4 pt-6 border-t border-outline-variant">
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
              Room Amenities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {room.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2.5 text-sm sm:text-base text-on-surface"
                >
                  {renderDetailAmenityIcon(amenity.icon)}
                  <span>{amenity.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4 pt-6 border-t border-outline-variant">
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
              House Policies
            </h2>
            <ul className="flex flex-col gap-3 text-sm sm:text-base text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-tertiary mt-1 shrink-0" aria-hidden="true" />
                <span>
                  Check-in from {propertyConfig.checkInTime} · Check-out until {propertyConfig.checkOutTime}.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Moon className="w-4 h-4 text-tertiary mt-1 shrink-0" aria-hidden="true" />
                <span>Quiet hours observed after 10:00 PM to preserve mountain stillness.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Wind className="w-4 h-4 text-tertiary mt-1 shrink-0" aria-hidden="true" />
                <span>Non-smoking interiors; outdoor terrace seating is available.</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Sticky Enquiry Summary Card */}
        <aside className="lg:col-span-5">
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5 lg:sticky lg:top-28">
            <div className="border-b border-outline-variant pb-4">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                Direct Stay Enquiry
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
                Plan Your Stay Here
              </h2>
            </div>

            <div className="flex items-center justify-between text-sm border-b border-outline-variant pb-3">
              <span className="text-on-surface-variant">Maximum Occupancy</span>
              <span className="font-semibold text-on-surface tabular-nums">
                {room.maxGuests} {room.maxGuests === 1 ? 'Guest' : 'Guests'}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm border-b border-outline-variant pb-3">
              <span className="text-on-surface-variant">Starting Nightly Tariff</span>
              <span className="font-semibold text-primary tabular-nums">
                {formatINR(room.startingRate)} / night
              </span>
            </div>

            <p className="font-body text-sm text-on-surface-variant leading-relaxed text-pretty">
              Share your preferred dates and guest count. Our team responds personally to confirm availability, meal preferences, and travel assistance.
            </p>

            <a
              href={`/?view=enquiry&room=${room.id}`}
              onClick={(e) => {
                e.preventDefault();
                onEnquireForRoom(room.id);
              }}
              className="w-full py-3.5 bg-primary text-on-primary text-center rounded-sm font-label text-sm font-semibold hover:bg-secondary transition-colors duration-150"
            >
              Enquire for {room.name}
            </a>

            <p className="font-body text-xs text-on-surface-variant text-center">
              No online payment required at enquiry stage.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default RoomDetailsView;
