export type RoomId = 'valley' | 'pinewood' | 'cottage';
export type RoomPreference = 'any' | RoomId;

export interface RoomData {
  id: RoomId;
  name: string;
  shortLabel: string;
  subtitle: string;
  startingRate: number;
  maxGuests: number;
  bedType: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  amenities: {
    icon: 'group' | 'bed' | 'window' | 'bath' | 'wifi' | 'balcony' | 'mountain' | 'utensils' | 'home' | 'sofa' | 'trees' | 'droplets';
    label: string;
  }[];
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const ROOMS: RoomData[] = [
  {
    id: 'valley',
    name: 'The Valley View',
    shortLabel: '2 Guests · Queen-Size Bed',
    subtitle: '2 Guests · Queen-Size Bed',
    startingRate: 2499,
    maxGuests: 2,
    bedType: 'Queen-size bed',
    shortDescription:
      'A sunlit corner room designed for couples and solo writers, with wide timber windows opening directly onto cedar slopes.',
    fullDescription:
      'Set on the quiet eastern corner of the homestay, The Valley View pairs a solid teak queen-size bed with wide wooden-framed windows that look straight into misty deodar groves. Thoughtfully sized for solo travellers or couples seeking calm mornings and crisp mountain air.',
    highlights: ['2 guests', 'Queen-size bed', 'Mountain-facing windows', 'Private bathroom', 'Wi-Fi'],
    amenities: [
      { icon: 'group', label: 'Maximum 2 guests' },
      { icon: 'bed', label: 'Queen-size solid teak bed' },
      { icon: 'window', label: 'Mountain-facing windows' },
      { icon: 'bath', label: 'Private en-suite bathroom' },
      { icon: 'wifi', label: 'Complimentary Wi-Fi' },
      { icon: 'droplets', label: '24-hour hot water' },
      { icon: 'utensils', label: 'Home-cooked meals on request' },
      { icon: 'trees', label: 'Reading corner by the window' },
    ],
    images: [
      {
        src: '/src/assets/images/room_valley_view_1796582475194.jpg',
        alt: 'The Valley View room with queen-size teak bed and corner mountain windows',
        caption: 'Corner Window Sanctuary',
      },
      {
        src: '/src/assets/images/welcome_veranda_tea_1796582475459.jpg',
        alt: 'Shared timber veranda overlooking misty Mussoorie hills with morning ginger tea',
        caption: 'Morning Chai on the Veranda',
      },
      {
        src: '/src/assets/images/hero_cottage_mist_1796582475173.jpg',
        alt: 'Exterior stone and timber façade among misty deodar pines',
        caption: 'Deodar Ridge Setting',
      },
    ],
  },
  {
    id: 'pinewood',
    name: 'The Pinewood Suite',
    shortLabel: 'Up to 3 Guests · King-Size Bed',
    subtitle: 'Up to 3 Guests · King-Size Bed',
    startingRate: 3999,
    maxGuests: 3,
    bedType: 'King-size bed',
    shortDescription:
      'Warm cedar-lined interiors with a private sit-out balcony for morning chai as golden light sweeps across the valley.',
    fullDescription:
      'Crafted with warm cedar panelling and handwoven mountain textiles, The Pinewood Suite offers generous space for couples or a small family of three. Open the French doors onto your private wooden balcony for sunrise tea above the Mussoorie ridges, with home-cooked breakfast included each morning.',
    highlights: ['Up to 3 guests', 'King-size bed', 'Private balcony', 'Valley views', 'Breakfast included'],
    amenities: [
      { icon: 'group', label: 'Up to 3 guests' },
      { icon: 'bed', label: 'King-size bed + optional extra cot' },
      { icon: 'balcony', label: 'Private timber sit-out balcony' },
      { icon: 'mountain', label: 'Unobstructed valley views' },
      { icon: 'utensils', label: 'Home-cooked breakfast included' },
      { icon: 'wifi', label: 'Complimentary Wi-Fi' },
      { icon: 'bath', label: 'Private bathroom with hot water' },
      { icon: 'trees', label: 'Cedar-lined interiors' },
    ],
    images: [
      {
        src: '/src/assets/images/room_pinewood_suite_1796582475370.jpg',
        alt: 'The Pinewood Suite with king-size bed and French doors opening onto a private balcony',
        caption: 'Cedar Suite & Private Balcony',
      },
      {
        src: '/src/assets/images/welcome_veranda_tea_1796582475459.jpg',
        alt: 'Morning tea service overlooking misty Himalayan ridges',
        caption: 'Sunrise Breakfast & Chai',
      },
      {
        src: '/src/assets/images/himalayan_dusk_bonfire_1796582476502.jpg',
        alt: 'Twilight mountain terrace and stone bonfire pit',
        caption: 'Evening Terrace Views',
      },
    ],
  },
  {
    id: 'cottage',
    name: 'The Himalayan Cottage',
    shortLabel: 'Up to 4 Guests · Private Cottage',
    subtitle: 'Up to 4 Guests · Private Cottage',
    startingRate: 5999,
    maxGuests: 4,
    bedType: 'Private cottage residence',
    shortDescription:
      'Our signature standalone stone-and-timber sanctuary for families or close friends, with a generous living room and private deck.',
    fullDescription:
      'Designed for unhurried mountain living, The Himalayan Cottage offers a private stone-and-timber residence with a spacious living area, stone hearth, sunlit dining nook, and outdoor seating overlooking sweeping Himalayan ridges. Ideal for families or small groups of up to four seeking privacy and warmth.',
    highlights: ['Up to 4 guests', 'Private cottage', 'Spacious living area', 'Outdoor seating', 'Panoramic mountain views'],
    amenities: [
      { icon: 'group', label: 'Up to 4 guests' },
      { icon: 'home', label: 'Private cottage entrance' },
      { icon: 'sofa', label: 'Spacious living area & hearth' },
      { icon: 'balcony', label: 'Private outdoor seating deck' },
      { icon: 'mountain', label: 'Panoramic mountain views' },
      { icon: 'wifi', label: 'Complimentary Wi-Fi' },
      { icon: 'droplets', label: '24-hour hot water' },
      { icon: 'utensils', label: 'Home-cooked meals on request' },
    ],
    images: [
      {
        src: '/src/assets/images/room_himalayan_cottage_1796582475963.jpg',
        alt: 'The Himalayan Cottage living area with stone fireplace and panoramic mountain windows',
        caption: 'Stone Hearth & Living Space',
      },
      {
        src: '/src/assets/images/hero_cottage_mist_1796582475173.jpg',
        alt: 'Private cottage exterior surrounded by misty deodar pines',
        caption: 'Private Cottage Exterior',
      },
      {
        src: '/src/assets/images/welcome_veranda_tea_1796582475459.jpg',
        alt: 'Outdoor timber veranda with morning tea overlooking Mussoorie hills',
        caption: 'Outdoor Seating & Valley Mist',
      },
    ],
  },
];

export function getRoomById(id: string | null | undefined): RoomData | undefined {
  return ROOMS.find((room) => room.id === id);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysDateString(baseDateStr: string, days: number): string {
  const [y, m, d] = baseDateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const [inY, inM, inD] = checkIn.split('-').map(Number);
  const [outY, outM, outD] = checkOut.split('-').map(Number);
  if (!inY || !inM || !inD || !outY || !outM || !outD) return 0;
  const utcIn = Date.UTC(inY, inM - 1, inD);
  const utcOut = Date.UTC(outY, outM - 1, outD);
  const diffDays = Math.round((utcOut - utcIn) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export interface StayValidationResult {
  valid: boolean;
  errors: string[];
  nights: number;
  totalGuests: number;
}

export function validateStayDatesAndOccupancy(params: {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomPreference: RoomPreference;
}): StayValidationResult {
  const errors: string[] = [];
  const today = getTodayDateString();
  const nights = calculateNights(params.checkIn, params.checkOut);
  const totalGuests = params.adults + params.children;

  if (!params.checkIn) {
    errors.push('Please choose a check-in date.');
  } else if (params.checkIn < today) {
    errors.push('Check-in date cannot be earlier than today.');
  }

  if (!params.checkOut) {
    errors.push('Please choose a check-out date.');
  } else if (params.checkIn && params.checkOut <= params.checkIn) {
    errors.push('Check-out date must be at least one night after check-in.');
  }

  if (params.adults < 1) {
    errors.push('At least 1 adult is required for an enquiry.');
  }

  if (params.roomPreference === 'any') {
    if (totalGuests > 4) {
      errors.push('Our largest single accommodation (The Himalayan Cottage) accommodates up to 4 guests.');
    }
  } else {
    const selectedRoom = getRoomById(params.roomPreference);
    if (selectedRoom && totalGuests > selectedRoom.maxGuests) {
      errors.push(
        `${selectedRoom.name} accommodates up to ${selectedRoom.maxGuests} guests (${totalGuests} selected). Choose a larger room or adjust guest count.`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    nights,
    totalGuests,
  };
}
