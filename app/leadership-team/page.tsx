import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import LeadershipPageClient from "@/components/leadership-team/LeadershipPageClient";

export const metadata: Metadata = {
  title: "Leadership Team | Sri Aurobindo Mira Universal School",
  description:
    "Meet the people whose vision, dedication and guidance shape the learning journey at Sri Aurobindo Mira Universal School.",
};

export default function LeadershipTeamPage() {
  return (
    <>
      <Navbar />
      <main id="hero" className="w-full bg-[#EAF5F8] overflow-x-clip">
        <LeadershipPageClient />
      </main>
    </>
  );
}
