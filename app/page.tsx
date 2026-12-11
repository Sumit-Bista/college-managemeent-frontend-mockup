import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { PanoramicSlice } from "@/components/Reveal";
import { PrincipalEthos } from "@/components/PrincipalEthos";
import { AcademicPrograms } from "@/components/AcademicPrograms";
import { NoticeBoard } from "@/components/NoticeBoard";
import { Gallery } from "@/components/Gallery";
import { AdmissionBanner } from "@/components/AdmissionBanner";
import { Footer } from "@/components/Footer";
import { photos } from "@/components/schoolData";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#1E293B]">
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <PanoramicSlice
          src={photos.classroom}
          pos="object-center"
          eager
          alt="Sagarmatha Vidya Sadan students engaged in classroom learning"
          caption="Jawalakhel Campus • Classroom Instruction & Student Life"
        />
        <PrincipalEthos />
        <AcademicPrograms />
        <Gallery />
        <NoticeBoard />
        <PanoramicSlice
          src={photos.library}
          pos="object-center"
          alt="Sagarmatha Vidya Sadan library and study hall"
          caption="Academic Archive & Reading Hall • Playgroup to +2"
          location="NEB Code 4210"
        />
        <AdmissionBanner />
      </main>
      <Footer />
    </div>
  );
}
