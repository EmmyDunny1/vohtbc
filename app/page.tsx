import HeroSlider from "@/components/HeroSlider";
import SectionBrigde1 from "@/components/SectionBridge1";
import SectionBridge2 from "@/components/SectionBridge2";
import HomeMissionVision from "@/components/HomeMissionVision";
import ProvostMessage from "@/components/ProvostMessage";
import Image from "next/image";



export default function Home() {
  return (
    <div>
      <main>
        <HeroSlider />
        <SectionBrigde1 />
        <HomeMissionVision /> 
        <SectionBridge2 />
        <ProvostMessage />
      </main>
    </div>
  );
}
