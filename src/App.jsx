import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./index.css";
import Hero from "./Sections/Hero/hero";
import Nav from "./Sections/Navigation/nav";
import Projects from "./Sections/Projects/projects";
import Skills from "./Sections/Skills/skills";
import Footer from "./Sections/Footer/footer";
import AnimatedCanvas from "./components/BG_Canvas/AnimatedCanvas";
import { useRef } from "react";
import { useScroll, useTransform, useSpring } from "framer-motion";

function App() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"], // fade out when Hero scrolls out
  });
  // It's better to run `git init` first to initialize your repository, commit your source code, and then use `npm run build` when you're ready to deploy or push the production build. The build output is usually not committed unless specifically needed.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Optional: smooth the animation
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 20 });
  const smoothOpacity = useSpring(opacity, { stiffness: 100, damping: 20 });

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div className="bg-black min-h-screen relative flex flex-col items-center">
              <AnimatedCanvas />

              {/* Background grid */}
              <div className="fixed top-0 w-full h-screen pointer-events-none z-[1] left-[calc(50.00000000000002% - 100% / 2)]">
                <div className="bg-[url(/public/bG.jpg)] bg-repeat opacity-[.075] h-full w-full bg-size-[128px]"></div>
              </div>
              {/* <div className="flex-none h-screen left-[calc(50.00000000000002% - 100% / 2)] fixed top-0 w-full">
                <div className="bg-[url(/public/bG.jpg)] bg-repeat opacity-[.075] h-full w-full bg-size-[128px] w-full h-full"></div>{" "}
              </div> */}

              <Nav />

              <main className="w-[70%] sm:w-full flex flex-col items-center gap-10 relative">
                {/* Hero section with scroll tracking */}
                <div ref={heroRef}>
                  <Hero Scale={smoothScale} Opacity={smoothOpacity} />
                </div>

                <Projects />
                <Skills />
                <Footer />
              </main>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
