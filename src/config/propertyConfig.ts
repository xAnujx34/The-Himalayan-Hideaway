export interface PropertyConfig {
  propertyName: string;
  tagline: string;
  locationLabel: string;
  siteUrl: string;
  addressLines: string[];
  phone: string;
  whatsappNumber: string; // Digits only with country code (e.g. '917078817866')
  email: string;
  checkInTime: string;
  checkOutTime: string;
  mapUrl: string;
  socialLinks: {
    label: string;
    href: string;
    external?: boolean;
  }[];
  policies: {
    title: string;
    detail: string;
  }[];
  /**
   * Controls WhatsApp enquiry redirect vs preview-only mode.
   */
  demoMode: boolean;
  /**
   * Portfolio / fictional business indexing guard.
   * When false (default), the site emits noindex/nofollow meta tags, X-Robots-Tag,
   * and Disallow: / in robots.txt so search engines do not index the fictional demo.
   * Set VITE_ALLOW_INDEXING=true when adapting this site for a real business.
   */
  allowIndexing: boolean;
  currency: 'INR';
  currencySymbol: string;
}

const envSiteUrl = (import.meta.env.VITE_SITE_URL || 'https://the-himalayan-hideaway.netlify.app').replace(/\/+$/, '');
const envAllowIndexing = import.meta.env.VITE_ALLOW_INDEXING === 'true';

export const propertyConfig: PropertyConfig = {
  propertyName: 'The Himalayan Hideaway',
  tagline: 'Escape the Ordinary. Embrace the Mountains.',
  locationLabel: 'Mussoorie · Uttarakhand',
  siteUrl: envSiteUrl,
  addressLines: [
    'Upper Ridge Lane, Near Landour Cantt',
    'Mussoorie, Uttarakhand, India',
    '(Sample Placeholder Address)',
  ],
  phone: '+91 70788 17866',
  whatsappNumber: '917078817866',
  email: 'stay@himalayanhideaway.example',
  checkInTime: '1:00 PM',
  checkOutTime: '11:00 AM',
  mapUrl: 'https://maps.google.com/?q=Mussoorie,Uttarakhand,India',
  socialLinks: [
    {
      label: 'WhatsApp Enquiries',
      href: 'https://wa.me/917078817866',
      external: true,
    },
    {
      label: 'Mussoorie Area Map',
      href: 'https://maps.google.com/?q=Mussoorie,Uttarakhand,India',
      external: true,
    },
  ],
  policies: [
    {
      title: 'Check-in & Check-out',
      detail: 'Check-in from 1:00 PM and check-out until 11:00 AM. Early arrival or late departure may be requested in your enquiry.',
    },
    {
      title: 'Enquiry & Confirmation',
      detail: 'All bookings begin as personal enquiries. Our hosts confirm availability, applicable taxes, and seasonal rates directly before confirming.',
    },
    {
      title: 'Quiet Mountain Hours',
      detail: 'Quiet hours are observed after 10:00 PM to preserve the stillness of the ridge for all guests.',
    },
    {
      title: 'Non-Smoking Interiors',
      detail: 'All indoor rooms and cottages are strictly non-smoking; designated outdoor terrace seating is available.',
    },
  ],
  demoMode: false,
  allowIndexing: envAllowIndexing,
  currency: 'INR',
  currencySymbol: '₹',
};
