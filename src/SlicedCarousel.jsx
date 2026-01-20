import { useRef } from "react";
import { cn } from "./lib/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(useGSAP);

function SlicedCarousel({ data, className }) {
  const container = useRef();
  const btnPrevRef = useRef(null);
  const btnNextRef = useRef(null);
  const curSlideRef = useRef(1);

  const isTabOrMobile = useMediaQuery({ query: "(max-width: 1023px)" });

  useGSAP(
    (_, contextSafe) => {
      const tl = gsap.timeline({ paused: true });

      const shutterDuration = 0.25;
      const shutterStagger = 0.04;

      tl.set(
        `.sliced-carousel-vid-1`,
        {
          opacity: 1,
        },
        "slide-0",
      );
      data.forEach((item, i) => {
        tl.to(
          [".slide-title", ".slide-number"],
          {
            duration: 0.5,
            ease: "power1.inOut",
            yPercent: (i + 1) * -100,
          },
          `slide-${i + 1}`,
        );
        tl.to(
          ".col-shutter",
          {
            transformOrigin: "right",
            scaleX: 1,
            duration: shutterDuration,
            ease: "power1.inOut",
            stagger: {
              grid: "auto",
              from: "end",
              axis: "x",
              each: shutterStagger,
            },
          },
          "<",
        );

        tl.set(`.sliced-carousel-vid-${i + 1}`, {
          opacity: 0,
        });

        tl.to(".col-shutter", {
          transformOrigin: "left",
          scaleX: 0,
          duration: shutterDuration,
          ease: "power1.inOut",
          stagger: {
            grid: "auto",
            from: "end",
            axis: "x",
            each: shutterStagger,
          },
        });
      });

      function setBtnState() {
        if (curSlideRef.current === 1) {
          btnPrevRef.current.style.opacity = 0.3;
          btnPrevRef.current.disabled = true;
        } else {
          btnPrevRef.current.style.opacity = 1;
          btnPrevRef.current.disabled = false;
        }
        if (curSlideRef.current === data.length) {
          btnNextRef.current.style.opacity = 0.3;
          btnNextRef.current.disabled = true;
        } else {
          btnNextRef.current.style.opacity = 1;
          btnNextRef.current.disabled = false;
        }
      }

      const handlePrev = contextSafe(() => {
        if (curSlideRef.current === 0) return;
        curSlideRef.current = curSlideRef.current - 1;
        tl.tweenTo(`slide-${curSlideRef.current}`, {
          ease: "none",
          onComplete: () => {
            setBtnState();
          },
          onReverseComplete: () => {
            setBtnState();
          },
        });
      });
      const handleNext = contextSafe(() => {
        if (curSlideRef.current === data.length) return;
        curSlideRef.current = curSlideRef.current + 1;
        tl.tweenTo(`slide-${curSlideRef.current}`, {
          ease: "none",
          onComplete: () => {
            setBtnState();
          },
          onReverseComplete: () => {
            setBtnState();
          },
        });
      });

      function handleKeyDown(e) {
        if (e.key === "ArrowLeft") handlePrev();
        else if (e.key === "ArrowRight") handleNext();
      }
      window.addEventListener("keydown", handleKeyDown);

      btnPrevRef.current.addEventListener("click", handlePrev);
      btnNextRef.current.addEventListener("click", handleNext);

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        btnPrevRef.current.removeEventListener("click", handlePrev);
        btnNextRef.current.removeEventListener("click", handleNext);
      };
    },
    {
      scope: container,
      dependencies: [data, isTabOrMobile],
      revertOnUpdate: true,
    },
  );

  return (
    <>
      <div
        ref={container}
        className={cn("w-full h-screen relative", className)}
      >
        <div className="absolute inset-0 isolate z-0">
          {data.map((item, i) => (
            <div
              className={cn(`sliced-carousel-vid-${i + 1}`, "absolute inset-0")}
              style={{
                zIndex: 5 - i,
              }}
              key={`carousel-vid-${i + 1}`}
            >
              <video
                src={item.src}
                poster={item.poster}
                preload="metadata"
                muted
                autoPlay
                loop
                className={cn(
                  "absolute top-0 left-0 size-full object-cover pointer-events-none",
                )}
              />
            </div>
          ))}
        </div>

        <div
          className={cn(
            "absolute inset-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center bg-gray-950/15",
          )}
        >
          {new Array(5).fill(1).map((_, i) => (
            <div
              className={cn(
                "w-px h-full bg-gray-50/50 row-start-1 relative z-1",
                i === 0 ? "opacity-0 invisible" : null,
                i === 2 ? "hidden sm:block" : null,
                i > 2 ? "hidden lg:block" : null,
              )}
              style={{
                gridColumnStart: i + 1,
              }}
              key={`col-border-${i}`}
            ></div>
          ))}

          <div className="row-start-1 col-start-1 sm:col-start-2 px-4 relative z-2">
            <div className="relative overflow-clip">
              {data.map((item, i) => (
                <h2
                  className={cn(
                    "slide-title text-lg lg:text-xl text-white",
                    i > 0 ? "absolute top-0 left-0 size-full" : "",
                  )}
                  style={{
                    transform: `translateY(${i * 100}%)`,
                  }}
                  key={item.title}
                >
                  {item.title}
                </h2>
              ))}
            </div>
          </div>

          <div className="row-start-1 col-start-2 sm:col-start-3 lg:col-start-4 text-lg lg:text-xl text-white px-4 relative z-2">
            <div className="relative overflow-clip">
              {data.map((_, i) => (
                <span
                  className={cn(
                    "slide-number inline-block",
                    i > 0 ? "absolute top-0 left-0 size-full" : "",
                  )}
                  style={{
                    transform: `translateY(${i * 100}%)`,
                  }}
                  key={`slide-num-${i}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ))}
              <span className="translate-x-[15%] inline-block">
                /{String(data.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {new Array(5).fill(1).map((_, i) => (
            <div
              className={cn(
                "col-shutter size-full bg-gray-900 row-start-1 relative z-0 origin-right scale-x-0",
                i === 2 ? "hidden sm:block" : null,
                i > 2 ? "hidden lg:block" : null,
              )}
              style={{
                gridColumnStart: i + 1,
              }}
              key={`col-shutter-${i}`}
            ></div>
          ))}

          <div className="row-start-1 col-start-1 self-end sm:self-auto max-sm:-translate-y-full pb-5 sm:pb-0 flex items-center justify-center relative z-10">
            <button
              ref={btnPrevRef}
              className="btn-prev size-16 lg:size-28 rounded-full flex items-center justify-center text-white bg-gray-50/10 border border-gray-50/10 backdrop-filter-[url(#glassFilter)] relative cursor-pointer disabled:cursor-auto drop-shadow-2xl drop-shadow-gray-900 transition-all duration-300 hover:-translate-y-[5%] hover:scale-105 active:translate-y-0 disabled:pointer-events-none"
              disabled
              style={{ opacity: 0.3 }}
            >
              <ChevronLeft
                size={isTabOrMobile ? 24 : 48}
                className={cn("text-white text-2xl lg:text-5xl")}
              />
              <svg
                className="h-full w-full pointer-events-none absolute inset-0"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs className="lg-filter-utils">
                  <filter
                    id="glassFilter"
                    colorInterpolationFilters="sRGB"
                    className="lg-filter-utils"
                  >
                    <feImage
                      x="0"
                      y="0"
                      width="100%"
                      height="100%"
                      result="map"
                      className="lg-filter-utils"
                      href="data:image/svg+xml,%3Csvg%20class%3D%22displacement-image%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20preserveAspectRatio%3D%22none%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22red%22%20x1%3D%22100%25%22%20y1%3D%220%25%22%20x2%3D%220%25%22%20y2%3D%220%25%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230000%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22red%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22blue%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%220%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230000%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22blue%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3C!--%20backdrop%20--%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%220%25%22%20y%3D%220%25%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%0A%20%20%20%20%20%20%3C!--%20red%20linear%20--%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%220%25%22%20y%3D%220%25%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20rx%3D%2212%22%20fill%3D%22url(%23red)%22%2F%3E%0A%20%20%20%20%20%20%3C!--%20blue%20linear%20--%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%220%25%22%20y%3D%220%25%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20rx%3D%2212%22%20fill%3D%22url(%23blue)%22%20style%3D%22mix-blend-mode%3A%20difference%22%2F%3E%0A%20%20%20%20%20%20%3C!--%20block%20out%20distortion%20--%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%221.2%25%22%20y%3D%221.2%25%22%20width%3D%2297.6%25%22%20height%3D%2297.6%25%22%20rx%3D%2212%22%20fill%3D%22hsl(0%200%25%2050%25%20%2F%200.93%22%20style%3D%22filter%3Ablur(8px)%22%2F%3E%0A%20%20%20%20%3C%2Fsvg%3E"
                    ></feImage>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      id="redchannel"
                      xChannelSelector="R"
                      yChannelSelector="B"
                      result="dispRed"
                      className="lg-filter-utils"
                      scale="-180"
                    ></feDisplacementMap>
                    <feColorMatrix
                      in="dispRed"
                      type="matrix"
                      values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                      result="red"
                      className="lg-filter-utils"
                    ></feColorMatrix>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      id="greenchannel"
                      xChannelSelector="R"
                      yChannelSelector="B"
                      result="dispGreen"
                      className="lg-filter-utils"
                      scale="-170"
                    ></feDisplacementMap>
                    <feColorMatrix
                      in="dispGreen"
                      type="matrix"
                      values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"
                      result="green"
                      className="lg-filter-utils"
                    ></feColorMatrix>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      id="bluechannel"
                      xChannelSelector="R"
                      yChannelSelector="B"
                      result="dispBlue"
                      className="lg-filter-utils"
                      scale="-160"
                    ></feDisplacementMap>
                    <feColorMatrix
                      in="dispBlue"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"
                      result="blue"
                      className="lg-filter-utils"
                    ></feColorMatrix>
                    <feBlend
                      in="red"
                      in2="green"
                      mode="screen"
                      result="rg"
                      className="lg-filter-utils"
                    ></feBlend>
                    <feBlend
                      in="rg"
                      in2="blue"
                      mode="screen"
                      result="output"
                      className="lg-filter-utils"
                    ></feBlend>
                    <feGaussianBlur
                      in="output"
                      stdDeviation="0.75"
                      className="lg-filter-utils"
                    ></feGaussianBlur>
                  </filter>
                </defs>
              </svg>
            </button>
          </div>

          <div className="row-start-1 col-start-2 sm:col-start-3 lg:col-start-5 self-end sm:self-auto max-sm:-translate-y-full pb-5 sm:pb-0 flex items-center justify-center relative z-10">
            <button
              ref={btnNextRef}
              className="btn-next size-16 lg:size-28 rounded-full flex items-center justify-center text-white bg-gray-50/10 border border-gray-50/10 backdrop-filter-[url(#glassFilter)] relative cursor-pointer disabled:cursor-auto drop-shadow-2xl drop-shadow-gray-900 transition-all duration-300 hover:-translate-y-[5%] hover:scale-105 active:translate-y-0 disabled:pointer-events-none"
            >
              <ChevronRight
                size={isTabOrMobile ? 24 : 48}
                className={cn("text-white text-2xl lg:text-5xl")}
              />
            </button>
          </div>
        </div>
      </div>
      <div className="relative size-28 hidden"></div>
    </>
  );
}

export default SlicedCarousel;
