import hero480Avif from '../assets/images/opt/hero-cottage-480w.avif';
import hero960Avif from '../assets/images/opt/hero-cottage-960w.avif';
import hero1376Avif from '../assets/images/opt/hero-cottage-1376w.avif';
import hero480Webp from '../assets/images/opt/hero-cottage-480w.webp';
import hero960Webp from '../assets/images/opt/hero-cottage-960w.webp';
import hero1376Webp from '../assets/images/opt/hero-cottage-1376w.webp';
import heroFallback from '../assets/images/opt/hero-cottage-fallback.jpg';

import bonfire480Avif from '../assets/images/opt/dusk-bonfire-480w.avif';
import bonfire960Avif from '../assets/images/opt/dusk-bonfire-960w.avif';
import bonfire1376Avif from '../assets/images/opt/dusk-bonfire-1376w.avif';
import bonfire480Webp from '../assets/images/opt/dusk-bonfire-480w.webp';
import bonfire960Webp from '../assets/images/opt/dusk-bonfire-960w.webp';
import bonfire1376Webp from '../assets/images/opt/dusk-bonfire-1376w.webp';
import bonfireFallback from '../assets/images/opt/dusk-bonfire-fallback.jpg';

import veranda480Avif from '../assets/images/opt/welcome-veranda-480w.avif';
import veranda800Avif from '../assets/images/opt/welcome-veranda-800w.avif';
import veranda1200Avif from '../assets/images/opt/welcome-veranda-1200w.avif';
import veranda480Webp from '../assets/images/opt/welcome-veranda-480w.webp';
import veranda800Webp from '../assets/images/opt/welcome-veranda-800w.webp';
import veranda1200Webp from '../assets/images/opt/welcome-veranda-1200w.webp';
import verandaFallback from '../assets/images/opt/welcome-veranda-fallback.jpg';

import valley480Avif from '../assets/images/opt/room-valley-480w.avif';
import valley800Avif from '../assets/images/opt/room-valley-800w.avif';
import valley1200Avif from '../assets/images/opt/room-valley-1200w.avif';
import valley480Webp from '../assets/images/opt/room-valley-480w.webp';
import valley800Webp from '../assets/images/opt/room-valley-800w.webp';
import valley1200Webp from '../assets/images/opt/room-valley-1200w.webp';
import valleyFallback from '../assets/images/opt/room-valley-fallback.jpg';

import pinewood480Avif from '../assets/images/opt/room-pinewood-480w.avif';
import pinewood800Avif from '../assets/images/opt/room-pinewood-800w.avif';
import pinewood1200Avif from '../assets/images/opt/room-pinewood-1200w.avif';
import pinewood480Webp from '../assets/images/opt/room-pinewood-480w.webp';
import pinewood800Webp from '../assets/images/opt/room-pinewood-800w.webp';
import pinewood1200Webp from '../assets/images/opt/room-pinewood-1200w.webp';
import pinewoodFallback from '../assets/images/opt/room-pinewood-fallback.jpg';

import cottage480Avif from '../assets/images/opt/room-cottage-480w.avif';
import cottage800Avif from '../assets/images/opt/room-cottage-800w.avif';
import cottage1200Avif from '../assets/images/opt/room-cottage-1200w.avif';
import cottage480Webp from '../assets/images/opt/room-cottage-480w.webp';
import cottage800Webp from '../assets/images/opt/room-cottage-800w.webp';
import cottage1200Webp from '../assets/images/opt/room-cottage-1200w.webp';
import cottageFallback from '../assets/images/opt/room-cottage-fallback.jpg';

export interface ResponsiveImageAsset {
  key: ImageAssetKey;
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  width: number;
  height: number;
}

export type ImageAssetKey =
  | 'hero-cottage'
  | 'dusk-bonfire'
  | 'welcome-veranda'
  | 'room-valley'
  | 'room-pinewood'
  | 'room-cottage';

export const IMAGE_ASSETS: Record<ImageAssetKey, ResponsiveImageAsset> = {
  'hero-cottage': {
    key: 'hero-cottage',
    avifSrcSet: `${hero480Avif} 480w, ${hero960Avif} 960w, ${hero1376Avif} 1376w`,
    webpSrcSet: `${hero480Webp} 480w, ${hero960Webp} 960w, ${hero1376Webp} 1376w`,
    fallbackSrc: heroFallback,
    width: 1376,
    height: 768,
  },
  'dusk-bonfire': {
    key: 'dusk-bonfire',
    avifSrcSet: `${bonfire480Avif} 480w, ${bonfire960Avif} 960w, ${bonfire1376Avif} 1376w`,
    webpSrcSet: `${bonfire480Webp} 480w, ${bonfire960Webp} 960w, ${bonfire1376Webp} 1376w`,
    fallbackSrc: bonfireFallback,
    width: 1376,
    height: 768,
  },
  'welcome-veranda': {
    key: 'welcome-veranda',
    avifSrcSet: `${veranda480Avif} 480w, ${veranda800Avif} 800w, ${veranda1200Avif} 1200w`,
    webpSrcSet: `${veranda480Webp} 480w, ${veranda800Webp} 800w, ${veranda1200Webp} 1200w`,
    fallbackSrc: verandaFallback,
    width: 1200,
    height: 896,
  },
  'room-valley': {
    key: 'room-valley',
    avifSrcSet: `${valley480Avif} 480w, ${valley800Avif} 800w, ${valley1200Avif} 1200w`,
    webpSrcSet: `${valley480Webp} 480w, ${valley800Webp} 800w, ${valley1200Webp} 1200w`,
    fallbackSrc: valleyFallback,
    width: 1200,
    height: 896,
  },
  'room-pinewood': {
    key: 'room-pinewood',
    avifSrcSet: `${pinewood480Avif} 480w, ${pinewood800Avif} 800w, ${pinewood1200Avif} 1200w`,
    webpSrcSet: `${pinewood480Webp} 480w, ${pinewood800Webp} 800w, ${pinewood1200Webp} 1200w`,
    fallbackSrc: pinewoodFallback,
    width: 1200,
    height: 896,
  },
  'room-cottage': {
    key: 'room-cottage',
    avifSrcSet: `${cottage480Avif} 480w, ${cottage800Avif} 800w, ${cottage1200Avif} 1200w`,
    webpSrcSet: `${cottage480Webp} 480w, ${cottage800Webp} 800w, ${cottage1200Webp} 1200w`,
    fallbackSrc: cottageFallback,
    width: 1200,
    height: 896,
  },
};
