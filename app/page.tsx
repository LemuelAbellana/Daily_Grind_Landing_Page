import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Niko from "@/components/sections/Niko";
import Products from "@/components/sections/Products";
import Reviews from "@/components/sections/Reviews";
import Services from "@/components/sections/Services";
import Visit from "@/components/sections/Visit";
import WalkIn from "@/components/sections/WalkIn";
import Motion from "@/components/site/Motion";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <WalkIn />
      <Gallery />
      <Reviews />
      <Services />
      <Niko />
      <Products />
      <Visit />
      <Motion />
    </main>
  );
}
