import { ReactLenis } from "lenis/react";
import Header from "./Header";
import SlicedCarousel from "./SlicedCarousel";

function App() {
  const videosData = [
    { src: "/videos/vid-3.mp4", title: "Modern Elegance" },
    { src: "/videos/vid-1.mp4", title: "Coastal Comfort" },
    { src: "/videos/vid-2.mp4", title: "Mediterranean Retreat" },
    { src: "/videos/vid-4.mp4", title: "Open Loft Living" },
    { src: "/videos/vid-5.mp4", title: "Minimalist Haven" },
  ];

  return (
    <>
      <ReactLenis root />
      <div className="min-h-screen">
        <Header projectName={"Sliced Carousel"} githubLink={"#"} />
        <SlicedCarousel data={videosData} />
      </div>
    </>
  );
}

export default App;
