import { ImageAssetKey } from './images';

export interface AmenityItem {
  id: string;
  title: string;
  icon: 'wifi' | 'mountain' | 'utensils' | 'parking' | 'flame' | 'armchair' | 'droplets' | 'compass';
}

export const AMENITIES: AmenityItem[] = [
  { id: 'wifi', title: 'Complimentary Wi-Fi', icon: 'wifi' },
  { id: 'views', title: 'Mountain Views', icon: 'mountain' },
  { id: 'meals', title: 'Home-Cooked Meals', icon: 'utensils' },
  { id: 'parking', title: 'Free Parking', icon: 'parking' },
  { id: 'bonfire', title: 'Bonfire on Request', icon: 'flame' },
  { id: 'seating', title: 'Outdoor Seating', icon: 'armchair' },
  { id: 'water', title: 'Hot Water', icon: 'droplets' },
  { id: 'travel', title: 'Local Travel Assistance', icon: 'compass' },
];

export interface ExperienceItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  visualType: 'photo' | 'illustration';
  asset?: ImageAssetKey;
  imageAlt?: string;
  illustrationKey?: 'nature-walk' | 'garhwali-cuisine' | 'local-sightseeing';
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sunrise',
    kicker: 'Dawn Ritual',
    title: 'Sunrise Watching',
    description:
      'Step onto the stone terrace with a warm cup of ginger chai as first light touches the distant Garhwal ridges and valley mist slowly lifts through the pines.',
    visualType: 'photo',
    asset: 'welcome-veranda',
    imageAlt: 'Morning ginger chai on the wooden veranda overlooking misty Himalayan peaks at sunrise',
  },
  {
    id: 'nature-walks',
    kicker: 'Forest Trails',
    title: 'Guided Nature Walks',
    description:
      'Follow quiet deodar and oak trails with a local host who knows the birds, wild herbs, and hidden viewpoints along the Mussoorie ridge.',
    visualType: 'illustration',
    illustrationKey: 'nature-walk',
  },
  {
    id: 'bonfires',
    kicker: 'Twilight Gathering',
    title: 'Evening Bonfires',
    description:
      'As mountain air turns crisp after dusk, gather around a crackling cedarwood firepit with woollen shawls, roasted snacks, and quiet stargazing.',
    visualType: 'photo',
    asset: 'dusk-bonfire',
    imageAlt: 'Warm evening stone bonfire under twilight pine trees overlooking Himalayan valleys',
  },
  {
    id: 'cuisine',
    kicker: 'From Our Kitchen',
    title: 'Authentic Garhwali Cuisine',
    description:
      'Savour slow-simmered pahadi lentils, hand-rolled mandua rotis, and seasonal mountain greens prepared fresh in our homestay kitchen.',
    visualType: 'illustration',
    illustrationKey: 'garhwali-cuisine',
  },
  {
    id: 'sightseeing',
    kicker: 'Beyond the Ridge',
    title: 'Local Sightseeing',
    description:
      'Explore Landour’s heritage bakeries, Camel’s Back Road, and quiet viewpoints at your own pace with curated local recommendations and cab assistance.',
    visualType: 'illustration',
    illustrationKey: 'local-sightseeing',
  },
];

export interface GalleryItem {
  id: string;
  asset: ImageAssetKey;
  alt: string;
  label: string;
  caption: string;
  colSpanClass: string;
  heightClass: string;
  sizes: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'cottage-exterior',
    asset: 'hero-cottage',
    alt: 'Stone and timber cottage exterior surrounded by misty deodar pines',
    label: 'Cottage Exterior',
    caption: 'Cottage Exterior — Misty Deodar Ridge',
    colSpanClass: 'md:col-span-7',
    heightClass: 'h-72 md:h-80',
    sizes: '(max-width: 767px) 100vw, 58vw',
  },
  {
    id: 'balcony',
    asset: 'welcome-veranda',
    alt: 'Wooden homestay veranda overlooking misty Mussoorie hills with morning chai',
    label: 'Veranda & Morning Chai',
    caption: 'Veranda — Morning Calm Above the Pines',
    colSpanClass: 'md:col-span-5',
    heightClass: 'h-72 md:h-80',
    sizes: '(max-width: 767px) 100vw, 42vw',
  },
  {
    id: 'room-pinewood',
    asset: 'room-pinewood',
    alt: 'Warm cedar-lined Pinewood Suite interior with private balcony',
    label: 'The Pinewood Suite',
    caption: 'Room Interiors — The Pinewood Suite',
    colSpanClass: 'md:col-span-4',
    heightClass: 'h-64',
    sizes: '(max-width: 767px) 100vw, 33vw',
  },
  {
    id: 'room-valley',
    asset: 'room-valley',
    alt: 'The Valley View bedroom with mountain-facing windows',
    label: 'The Valley View',
    caption: 'Morning Light — The Valley View Corner Room',
    colSpanClass: 'md:col-span-4',
    heightClass: 'h-64',
    sizes: '(max-width: 767px) 100vw, 33vw',
  },
  {
    id: 'room-cottage',
    asset: 'room-cottage',
    alt: 'The Himalayan Cottage living area with stone hearth',
    label: 'Stone Hearth Living',
    caption: 'The Himalayan Cottage — Hearth & Dining Nook',
    colSpanClass: 'md:col-span-4',
    heightClass: 'h-64',
    sizes: '(max-width: 767px) 100vw, 33vw',
  },
  {
    id: 'mountain-views',
    asset: 'dusk-bonfire',
    alt: 'Panoramic Himalayan mountain ridges at twilight with bonfire terrace',
    label: 'Mountain Views at Dusk',
    caption: 'Mountain Views — Garhwal Horizon at Dusk',
    colSpanClass: 'md:col-span-12',
    heightClass: 'h-64 md:h-72',
    sizes: '(max-width: 1280px) 100vw, 1216px',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  contextLabel: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '“Waking up to mist drifting past the pinewood balcony with hot ginger tea felt like stepping out of time altogether.”',
    guestName: 'Ananya & Vikram S.',
    contextLabel: 'Sample Guest Story · The Pinewood Suite',
  },
  {
    id: 't2',
    quote:
      '“The home-cooked Garhwali dinner beside the evening bonfire was the quiet highlight of our week in Mussoorie.”',
    guestName: 'Meera Kulkarni',
    contextLabel: 'Sample Guest Story · The Himalayan Cottage',
  },
  {
    id: 't3',
    quote:
      '“Thoughtful, unhurried hospitality. Nothing felt commercial—just warm timber, crisp mountain air, and total calm.”',
    guestName: 'Rohan & Tara N.',
    contextLabel: 'Sample Guest Story · The Valley View',
  },
];

export interface AttractionItem {
  id: string;
  name: string;
  description: string;
}

export const NEARBY_ATTRACTIONS: AttractionItem[] = [
  {
    id: 'landour',
    name: 'Landour',
    description: 'Quiet deodar-shaded lanes, heritage chapels, and timeless hillside bakeries above town.',
  },
  {
    id: 'camels-back',
    name: 'Camel’s Back Road',
    description: 'A tranquil ridge-side promenade known for crisp morning walks and sweeping sunset views.',
  },
  {
    id: 'mall-road',
    name: 'Mall Road',
    description: 'Mussoorie’s classic hillside boulevard with bookshops, cafés, and local crafts.',
  },
  {
    id: 'company-garden',
    name: 'Company Garden',
    description: 'Terraced botanical lawns and seasonal blooms ideal for relaxed afternoon visits.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'checkin-checkout',
    question: 'What are the check-in and check-out timings?',
    answer:
      'Check-in is from 1:00 PM and check-out is until 11:00 AM. Early check-in or late check-out requests can be noted in your enquiry and are subject to availability.',
  },
  {
    id: 'food',
    question: 'Is home-cooked food available at the property?',
    answer:
      'Yes, freshly cooked Garhwali and North Indian meals are prepared in our kitchen. Breakfast is included with The Pinewood Suite, and lunch or dinner can be requested in advance.',
  },
  {
    id: 'parking',
    question: 'Is parking available for guests?',
    answer:
      'Complimentary private parking is available on-site for guests arriving by personal vehicle or cab.',
  },
  {
    id: 'children-guests',
    question: 'What is the policy for children and extra guests?',
    answer:
      'Children are warmly welcomed. Extra bedding can be arranged in The Pinewood Suite (up to 3 guests) and The Himalayan Cottage (up to 4 guests) upon prior request.',
  },
  {
    id: 'wifi',
    question: 'How reliable is the Wi-Fi?',
    answer:
      'Complimentary Wi-Fi is available across all rooms and common seating areas, suitable for light remote work and staying connected.',
  },
  {
    id: 'cancellations',
    question: 'How do cancellation enquiries work?',
    answer:
      'Because reservations are handled personally via enquiry, our team shares clear rescheduling and cancellation terms directly when confirming your dates.',
  },
  {
    id: 'bonfire',
    question: 'Can we arrange an evening bonfire?',
    answer:
      'Yes, evening bonfires can be arranged on request, weather permitting. Let us know during your enquiry or on the morning of your stay.',
  },
];
