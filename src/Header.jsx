function Header({ projectName, githubLink }) {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 rounded-full bg-gray-50/10 border border-gray-50/10 backdrop-filter-[url(#glassFilterNav)] drop-shadow-2xl drop-shadow-gray-900 px-4 py-2 w-[calc(100%-40px)] md:w-full sm:max-w-md z-50">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl text-white">{projectName}</h1>

        <a href={githubLink} target="_blank" className="size-5 block">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            // class="bi bi-github"
            viewBox="0 0 16 16"
            className="bi bi-github size-full text-white"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
          </svg>
        </a>
      </div>
      <svg
        className="h-full w-full pointer-events-none absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs className="lg-filter-utils">
          <filter
            id="glassFilterNav"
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
    </header>
  );
}

export default Header;
