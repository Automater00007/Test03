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
// The hotel's own pool photography. The Gemini sparkle in the supplied frames
// was cropped out rather than painted over, then re-encoded under 100 KB.
import poolHero from "@/public/Still-Season/pool-hero.webp";
import poolHeroMobile from "@/public/Still-Season/pool-hero-mobile.webp";
import pool2 from "@/public/Still-Season/pool-2.webp";
import pool3 from "@/public/Still-Season/pool-3.webp";
import pool4 from "@/public/Still-Season/pool-4.webp";
import poster1 from "@/public/Still-Season/poster-1.webp";
import poster2 from "@/public/Still-Season/poster-2.webp";
// Room photographs supplied by the hotel, one set per category. The Superior
// Room has no supplied photographs yet and still uses placeholders below.
import premium1 from "@/public/Still-Season/premium-1.webp";
import premium2 from "@/public/Still-Season/premium-2.webp";
import premium3 from "@/public/Still-Season/premium-3.webp";
import executive1 from "@/public/Still-Season/executive-1.webp";
import executive2 from "@/public/Still-Season/executive-2.webp";
import executive3 from "@/public/Still-Season/executive-3.webp";
import executive4 from "@/public/Still-Season/executive-4.webp";
import executive5 from "@/public/Still-Season/executive-5.webp";
import executive6 from "@/public/Still-Season/executive-6.webp";
import executive7 from "@/public/Still-Season/executive-7.webp";
import executive8 from "@/public/Still-Season/executive-8.webp";
import executiveBalcony1 from "@/public/Still-Season/executive-balcony-1.webp";
import executiveBalcony2 from "@/public/Still-Season/executive-balcony-2.webp";
import executiveBalcony3 from "@/public/Still-Season/executive-balcony-3.webp";
import executiveBalcony4 from "@/public/Still-Season/executive-balcony-4.webp";
import family1 from "@/public/Still-Season/family-1.webp";
import family2 from "@/public/Still-Season/family-2.webp";
import family3 from "@/public/Still-Season/family-3.webp";
import family4 from "@/public/Still-Season/family-4.webp";
import family5 from "@/public/Still-Season/family-5.webp";
import family6 from "@/public/Still-Season/family-6.webp";
import presidential1 from "@/public/Still-Season/presidential-1.webp";
import presidential2 from "@/public/Still-Season/presidential-2.webp";
import presidential3 from "@/public/Still-Season/presidential-3.webp";
import presidential4 from "@/public/Still-Season/presidential-4.webp";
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
  "pool-hero-mobile": poolHeroMobile,
  "pool-2": pool2,
  "pool-3": pool3,
  "pool-4": pool4,
  "premium-1": premium1,
  "premium-2": premium2,
  "premium-3": premium3,
  "executive-1": executive1,
  "executive-2": executive2,
  "executive-3": executive3,
  "executive-4": executive4,
  "executive-5": executive5,
  "executive-6": executive6,
  "executive-7": executive7,
  "executive-8": executive8,
  "executive-balcony-1": executiveBalcony1,
  "executive-balcony-2": executiveBalcony2,
  "executive-balcony-3": executiveBalcony3,
  "executive-balcony-4": executiveBalcony4,
  "family-1": family1,
  "family-2": family2,
  "family-3": family3,
  "family-4": family4,
  "family-5": family5,
  "family-6": family6,
  "presidential-1": presidential1,
  "presidential-2": presidential2,
  "presidential-3": presidential3,
  "presidential-4": presidential4,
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
  if (/pool-hero-mobile/i.test(path)) return 50;
  if (/pool-hero|facade/i.test(path)) return 40;
  return 45;
}

export default photo;
