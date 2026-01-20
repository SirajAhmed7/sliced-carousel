import { ReactLenis } from "lenis/react";
import Header from "./Header";
import SlicedCarousel from "./SlicedCarousel";

function App() {
  const videosData = [
    {
      src: "https://stream.mux.com/jN3BH8xj0101Y4a83AZsf0002v02mo9v02uGrKCLtRphNpOQg.m3u8",
      poster:
        "https://image.mux.com/jN3BH8xj0101Y4a83AZsf0002v02mo9v02uGrKCLtRphNpOQg/thumbnail.webp?time=0",
      title: "Modern Elegance",
    },
    {
      src: "https://stream.mux.com/IXFNIbgeNA00rJUrf39vkjZxGVkp6BgoUrXQNL2Syc2o.m3u8",
      poster:
        "https://image.mux.com/IXFNIbgeNA00rJUrf39vkjZxGVkp6BgoUrXQNL2Syc2o/thumbnail.webp?time=0",
      title: "Coastal Comfort",
    },
    {
      src: "https://stream.mux.com/COjQ34ju2ZAXfQKcDyO00jvejQx562x4S7cqdNi016zn8.m3u8",
      poster:
        "https://image.mux.com/COjQ34ju2ZAXfQKcDyO00jvejQx562x4S7cqdNi016zn8/thumbnail.webp?time=0",
      title: "Mediterranean Retreat",
    },
    {
      src: "https://stream.mux.com/sSlcX8oeEPxVsY02e01NNWwD2UC01zD8k77i7mK77oekdE.m3u8",
      poster:
        "https://image.mux.com/sSlcX8oeEPxVsY02e01NNWwD2UC01zD8k77i7mK77oekdE/thumbnail.webp?time=0",
      title: "Open Loft Living",
    },
    {
      src: "https://stream.mux.com/z01r5M4NHch1dXKtU01ZyCtD8xQ02wm0100jt1vEocztZnOA.m3u8",
      poster:
        "https://image.mux.com/z01r5M4NHch1dXKtU01ZyCtD8xQ02wm0100jt1vEocztZnOA/thumbnail.webp?time=0",
      title: "Minimalist Haven",
    },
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
