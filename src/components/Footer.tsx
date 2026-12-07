import React, { useState } from 'react';
import { X } from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';
import { MountainLogo } from './MountainLogo';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenRoomDetails: () => void;
  onOpenBookingEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = React.memo(
  ({ onNavigateHome, onOpenRoomDetails, onOpenBookingEnquiry }) => {
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer
        id="contact"
        className="cv-auto bg-primary text-on-primary pt-12 pb-24 md:pb-10 border-t border-antique-gold/30 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Site Navigation and Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-warm-ivory/15">
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <MountainLogo width={28} height={20} />
                <span className="font-headline text-2xl font-semibold text-warm-ivory">
                  {propertyConfig.propertyName}
                </span>
              </div>
              <p className="font-body text-sm text-warm-ivory/85 max-w-sm text-pretty leading-relaxed">
                {propertyConfig.tagline} An intimate boutique homestay in Mussoorie, Uttarakhand.
              </p>
              <div className="flex flex-col gap-1 text-sm text-warm-sand">
                <span>{propertyConfig.email}</span>
                <a
                  href={`tel:${propertyConfig.phone.replace(/\s+/g, '')}`}
                  className="tabular-nums hover:text-warm-ivory transition-colors w-fit"
                >
                  {propertyConfig.phone}
                </a>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-3">
              <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-warm-sand">
                Explore
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-warm-ivory/85">
                <li>
                  <a
                    href="/#our-stay"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('our-stay');
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Our Stay
                  </a>
                </li>
                <li>
                  <a
                    href="/#rooms"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('rooms');
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Rooms
                  </a>
                </li>
                <li>
                  <a
                    href="/#experiences"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('experiences');
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Experiences
                  </a>
                </li>
                <li>
                  <a
                    href="/#gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('gallery');
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Gallery
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-warm-sand">
                Enquiries &amp; Policies
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-warm-ivory/85">
                <li>
                  <a
                    href="/?view=enquiry"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenBookingEnquiry();
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Booking Enquiry Form
                  </a>
                </li>
                <li>
                  <a
                    href="/?view=room&room=cottage"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenRoomDetails();
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Room Details &amp; Policies
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPoliciesOpen(true)}
                    className="py-0.5 hover:text-warm-sand transition-colors cursor-pointer"
                  >
                    House Rules &amp; Terms
                  </button>
                </li>
                <li>
                  <a
                    href="/#location"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('location');
                    }}
                    className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                  >
                    Location &amp; Travel
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 flex flex-col gap-3">
              <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-warm-sand">
                Connect
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-warm-ivory/85">
                {propertyConfig.socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      className="inline-block py-0.5 hover:text-warm-sand transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-warm-ivory/75">
            <p className="tabular-nums">
              © {currentYear} {propertyConfig.propertyName}, Mussoorie. All rights reserved.
            </p>
            <p className="font-label text-xs font-medium uppercase tracking-wider text-warm-sand/85">
              Concept Hospitality Website · Fictional Demonstration Brand
            </p>
          </div>
        </div>
      </footer>

      {policiesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policies-modal-title"
          className="fixed inset-0 z-50 bg-charcoal/75 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPoliciesOpen(false);
          }}
        >
          <div className="bg-surface text-on-surface border border-outline-variant rounded-md max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-tertiary">
                  Homestay Guidelines
                </span>
                <h2 id="policies-modal-title" className="font-headline text-2xl font-semibold text-on-surface">
                  Property Policies
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPoliciesOpen(false)}
                aria-label="Close policies dialog"
                className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-low cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {propertyConfig.policies.map((policy) => (
                <div key={policy.title} className="border-b border-outline-variant/60 pb-3 last:border-b-0 last:pb-0">
                  <h3 className="font-title text-sm font-semibold text-on-surface">{policy.title}</h3>
                  <p className="font-body text-sm text-on-surface-variant mt-1 leading-relaxed">
                    {policy.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
  }
);

Footer.displayName = 'Footer';
