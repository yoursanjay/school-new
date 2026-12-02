import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import LifeOfSamClient from "@/components/life-of-sam/LifeOfSamClient";

export const metadata: Metadata = {
  title: "Life of Sam | Sri Aurobindo Mira Universal School",
  description:
    "Explore daily student life, academics, sports, creative arts, celebrations, and campus moments at Sri Aurobindo Mira Universal School.",
};

export default function CampusLifeOfSamPage() {
  return (
    <>
      <Navbar />
      <LifeOfSamClient
        replaceHeroWithImage
        useSiteWideChrome
        showCrossDisciplinarySection={false}
        showCreativeMindsSection
        showSchoolActivitiesSection={false}
        showHighlightsSection={false}
        showcaseGallery
      />
    </>
  );
}
