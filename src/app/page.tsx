import IntroSection from "../components/custom/IntroSection";
import WorkGallery from "../components/custom/WorkGallery";
import SpotifyPlayer from "../components/custom/SpotifyPlayer";
import { getCarouselImages } from "../lib/carousel";

export default async function Home() {
  const carouselImages = await getCarouselImages();

  return (
    <div className="">
      <img src="/hernix1.svg" alt="MyApp Logo" className="w-full block" />
      <WorkGallery images={carouselImages} />
      <SpotifyPlayer></SpotifyPlayer>
      <IntroSection></IntroSection>
    </div>
  );
}
