import HeroFilm from "@/components/home/HeroFilm";
import Statement from "@/components/home/Statement";
import Estate from "@/components/home/Estate";
import CoverFlowGallery from "@/components/home/CoverFlowGallery";
import Suites from "@/components/home/Suites";
import StayFeatures from "@/components/home/StayFeatures";
import Restaurant from "@/components/home/Restaurant";
import LivingWater from "@/components/water/LivingWater";
import BalconyView from "@/components/home/BalconyView";
import LocationSection from "@/components/home/LocationSection";
import GuestNotes from "@/components/home/GuestNotes";
import BlogTeaser from "@/components/home/BlogTeaser";
import HomeFaq from "@/components/home/HomeFaq";
import ClosingCTA from "@/components/home/ClosingCTA";
import BookingPopupLoader from "@/components/BookingPopupLoader";
import { getDisplayReviews } from "@/lib/googleReviews";

export default async function HomePage() {
  const { reviews, mapsUrl } = await getDisplayReviews();
  return (
    <>
      <HeroFilm />
      <Statement />
      <Estate />
      <Suites />
      <StayFeatures />
      <Restaurant />
      <LivingWater />
      <CoverFlowGallery />
      <BalconyView />
      <LocationSection />
      <GuestNotes reviews={reviews} googleMapsUrl={mapsUrl} />
      <BlogTeaser />
      <HomeFaq />
      <ClosingCTA />
      <BookingPopupLoader />
    </>
  );
}
