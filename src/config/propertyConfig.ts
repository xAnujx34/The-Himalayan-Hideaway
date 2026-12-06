export interface PropertyConfig {
  propertyName: string;
  tagline: string;
  locationLabel: string;
  addressLines: string[];
  phone: string;
  whatsappNumber: string; // Digits only with country code (e.g. '919800000000') when live; empty string uses demo preview modal
  email: string;
  checkInTime: string;
  checkOutTime: string;
  mapUrl: string;
  socialLinks: {
    label: string;
    href: string;
  }[];
  policies: {
    title: string;
    detail: string;
  }[];
  demoMode: boolean;
  currency: 'INR';
  currencySymbol: string;
}

export const propertyConfig: PropertyConfig = {
  propertyName: 'The Himalayan Hideaway',
  tagline: 'Escape the Ordinary. Embrace the Mountains.',
  locationLabel: 'Mussoorie · Uttarakhand',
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
    { label: 'Instagram', href: '#contact' },
    { label: 'Pinterest', href: '#contact' },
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
  currency: 'INR',
  currencySymbol: '₹',
};
