import { photo } from "@/lib/photos";

import type { StaticImageData } from "next/image";

export type PoolImage = { src: StaticImageData; alt: string };

/**
 * Every photograph in the property library. Sections pull from this pool with a
 * deterministic seed so the site feels varied but never changes between the
 * server render and the client hydration.
 */
export const imagePool: PoolImage[] = [
  { src: photo("exterior"), alt: "The exterior of Still Season in the autumn light" },
  { src: photo("facade"), alt: "The house against the mountains" },
  { src: photo("entrance"), alt: "A quiet seating area by the window" },
  { src: photo("approach"), alt: "The staircase in the main house" },
  { src: photo("lawn"), alt: "The mountain view from the balcony" },
  { src: photo("lawn-night"), alt: "The dining room with its chandelier" },
  { src: photo("lounge"), alt: "The lounge, timber and deep sofas" },
  { src: photo("lobby"), alt: "The lobby, looking toward reception" },
  { src: photo("reception"), alt: "The reception lounge" },
  { src: photo("corridor"), alt: "The corridor on the room floors" },
  { src: photo("balcony"), alt: "A private balcony facing the valley" },
  { src: photo("balcony-breakfast"), alt: "Breakfast on the balcony" },
  { src: photo("restaurant"), alt: "The restaurant, with the valley in the window" },
  { src: photo("restaurant-2"), alt: "Tables laid in the dining room" },
  { src: photo("bathroom"), alt: "A marble bathroom with a walk-in shower" },
  { src: photo("bathroom-2"), alt: "A marble bathroom with a walk-in shower" },
  { src: photo("room-detail"), alt: "A king bed and a tray of fruit" },
  { src: photo("poster-1"), alt: "A bedroom in late-afternoon light" },
  { src: photo("poster-2"), alt: "The dining room at dinner time" },
  { src: photo("suite-king-1"), alt: "Premium Room with king bed" },
  { src: photo("suite-king-2"), alt: "Premium Room in warm daylight" },
  { src: photo("suite-king-3"), alt: "Premium Room, bed and reading chair" },
  { src: photo("suite-king-4"), alt: "Premium Room with a window seat" },
  { src: photo("suite-king-5"), alt: "Premium Room, tufted headboard" },
  { src: photo("suite-king-6"), alt: "Premium Room from the doorway" },
  { src: photo("suite-king-7"), alt: "Premium Room under warm downlights" },
  { src: photo("attic-room"), alt: "A room with a sloped ceiling" },
  { src: photo("attic-room1"), alt: "A room with seating by the window" },
  { src: photo("attic-room2"), alt: "A room with warm timber panelling" },
  { src: photo("attic-room3"), alt: "A warm bedroom with timber panelling" },
];
