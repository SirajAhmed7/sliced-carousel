import { useRef } from "react";
import { ReactLenis } from "lenis/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "./lib/utils";
import Header from "./Header";

gsap.registerPlugin();

function App() {
  const container = useRef();

  useGSAP(
    () => {
      // Animation here
    },
    { scope: container }
  );

  return (
    <>
      <ReactLenis root />
      <div ref={container} className="min-h-screen">
        <Header projectName={"Sliced Carousel"} githubLink={"#"} />
      </div>
    </>
  );
}

export default App;
