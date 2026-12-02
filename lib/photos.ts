/**
 * The property photo library.
 *
 * Statically imported so Next.js optimises them at BUILD time (responsive
 * AVIF/WebP srcsets, no on-demand transform, no cold-cache delay on first
 * visit). Sections reference photos by these slugs; a single path change here
 * updates the whole site.
 */

import type { StaticImageData } from "next/image";

import approach from "@/public/Still-Season/approach.webp";
import atticRoom from "@/public/Still-Season/attic-room.webp";
import atticRoom1 from "@/public/Still-Season/attic-room1.webp";
import atticRoom2 from "@/public/Still-Season/attic-room2.webp";
import atticRoom3 from "@/public/Still-Season/attic-room3.webp";
import balcony from "@/public/Still-Season/balcony.webp";
import balconyBreakfast from "@/public/Still-Season/poster-4.webp";
import bathroom from "@/public/Still-Season/bathroom.webp";
import bathroom2 from "@/public/Still-Season/bathroom-2.webp";
import bathroom3 from "@/public/Still-Season/bathroom-3.webp";
import bathroom4 from "@/public/Still-Season/bathroom-4.webp";
import bathroom5 from "@/public/Still-Season/bathroom-5.webp";
import bathroom6 from "@/public/Still-Season/bathroom-6.webp";
import corridor from "@/public/Still-Season/corridor.webp";
import entrance from "@/public/Still-Season/entrance.webp";
import exterior from "@/public/Still-Season/exterior.webp";
import facade from "@/public/Still-Season/facade.webp";
import lawn from "@/public/Still-Season/lawn.webp";
import lawnNight from "@/public/Still-Season/poster-3.webp";
import lobby from "@/public/Still-Season/lobby.webp";
import lounge from "@/public/Still-Season/lounge.webp";
import pool from "@/public/Still-Season/pool.webp";
// Bright pool photograph from Unsplash (images.unsplash.com/photo-1576013551627-0cc20b96c2a7).
import poolHero from "@/public/Still-Season/pool-hero.webp";
import poster1 from "@/public/Still-Season/poster-1.webp";
import poster2 from "@/public/Still-Season/poster-2.webp";
import reception from "@/public/Still-Season/reception.webp";
import restaurant from "@/public/Still-Season/restaurant.webp";
import restaurant2 from "@/public/Still-Season/restaurant-2.webp";
import roomDetail from "@/public/Still-Season/room-detail.webp";
import suiteKing1 from "@/public/Still-Season/suite-king-1.webp";
import suiteKing2 from "@/public/Still-Season/suite-king-2.webp";
import suiteKing3 from "@/public/Still-Season/suite-king-3.webp";
import suiteKing4 from "@/public/Still-Season/suite-king-4.webp";
import suiteKing5 from "@/public/Still-Season/suite-king-5.webp";
import suiteKing6 from "@/public/Still-Season/suite-king-6.webp";
import suiteKing7 from "@/public/Still-Season/suite-king-7.webp";
import familyRoom from "@/public/Still-Season/family-room.webp";
import presidentialRoom from "@/public/Still-Season/presidential-room.webp";
import presidentialSuite from "@/public/Still-Season/presidential-suite.webp";
import greenRoom from "@/public/Still-Season/green-room.webp";
import greenRoom2 from "@/public/Still-Season/green-room-2.webp";
import breakfast from "@/public/Still-Season/breakfast.webp";
import diningHall from "@/public/Still-Season/dining-hall.webp";
import diningRoom from "@/public/Still-Season/dining-room.webp";
import diningWindow from "@/public/Still-Season/dining-window.webp";
import room31 from "@/public/Still-Season/room-31.webp";
import room32 from "@/public/Still-Season/room-32.webp";
import room34 from "@/public/Still-Season/room-34.webp";
import room40 from "@/public/Still-Season/room-40.webp";

const FILES = {
  exterior,
  attic: atticRoom,
  "attic-room": atticRoom,
  "attic-room1": atticRoom1,
  "attic-room2": atticRoom2,
  "attic-room3": atticRoom3,
  facade,
  entrance,
  approach,
  lawn,
  "lawn-night": lawnNight,
  lounge,
  lobby,
  reception,
  corridor,
  elevator: corridor,
  balcony,
  "balcony-breakfast": balconyBreakfast,
  pool,
  "pool-hero": poolHero,
  restaurant,
  "restaurant-2": restaurant2,
  "dining-hall": diningHall,
  "dining-room": diningRoom,
  "dining-window": diningWindow,
  breakfast,
  bathroom,
  "bathroom-2": bathroom2,
  "bathroom-3": bathroom3,
  "bathroom-4": bathroom4,
  "bathroom-5": bathroom5,
  "bathroom-6": bathroom6,
  "room-detail": roomDetail,
  "poster-1": poster1,
  "poster-2": poster2,
  "poster-3": lawnNight,
  "poster-4": balconyBreakfast,
  "suite-king-1": suiteKing1,
  "suite-king-2": suiteKing2,
  "suite-king-3": suiteKing3,
  "suite-king-4": suiteKing4,
  "suite-king-5": suiteKing5,
  "suite-king-6": suiteKing6,
  "suite-king-7": suiteKing7,
  "family-room": familyRoom,
  "presidential-room": presidentialRoom,
  "presidential-suite": presidentialSuite,
  "green-room": greenRoom,
  "green-room-2": greenRoom2,
  "room-31": room31,
  "room-32": room32,
  "room-34": room34,
  "room-40": room40,
};

export function photo(name: keyof typeof FILES) {
  return FILES[name];
}

/**
 * Quality budget for a photograph.
 *
 * Most editorial photos hold up at 45. A few dense sources (the façade, the
 * exterior and the bright pool photograph) stay above the 100 KB audit budget
 * at that setting even after the optimizer's 1200px cap, so they get a little
 * more compression. The browser still receives AVIF at full size.
 */
export function photoQuality(src: string | StaticImageData): number {
  const path = typeof src === "string" ? src : src.src;
  if (/exterior/i.test(path)) return 38;
  if (/pool-hero|facade/i.test(path)) return 40;
  return 45;
}

export default photo;
