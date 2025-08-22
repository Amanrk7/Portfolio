import { motion } from "framer-motion";
import { useState } from "react";

export default function Skills() {
  const [showBoxBorderAnim, setShowBoxBorderAnim] = useState(false);
  const num_of_circles = 7;
  const skill_array = [
    "React JS",
    "Frot End Development",
    "API's",
    "CSS",
    "TailwindCSS",
    "Styled Components",
    "Firebase",
    "GIT",
    "SQL",
    "Canva",
    "Figma",
    "Html",
    "JavaScript",
    "Python",
    "Deep Learning",
  ];

  return (
    <div className="w-full h-screen h-min-fit p-5 justify-center relative flex flex-col gap-9 flex-wrap">
      <h1
        id="skills"
        className="projects_header sticky top-30 w-full text-center text-amber-400 font-semibold text-xl p-3 "
        style={{ fontWeight: "900" }}
      >
        Skills
      </h1>

      <div
        className="absolute w-full h-full flex justify-center items-center p-0 m-0 l-0 r-0 t-0 b-0 overflow-hidden"
        style={{ alignSelf: "anchor-center", justifySelf: "anchor-center" }}
      >
        {Array.from({ length: num_of_circles }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full border-2 border-gray-400"
            style={{
              width: `${(i + 1) * 120}px`,
              height: `${(i + 1) * 120}px`,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              opacity: ".1",
            }}
          />
        ))}
      </div>

      <div
        id="skills_grid"
        className="relative w-full h-fit transparent text-white justify-center grid grid-flow-col grid-rows-4 gap-4 text-center justify-items-center"
      >
        {skill_array.map((skill, i) => (
          <div
            key={i}
            className="skills skill_1 text-size-[18px] text-white h-fit w-fit flex flex-wrap rounded-xl justify-center items-center relative p-1 z-9 overflow-hidden "
            style={{
              backgroundImage:
                "radial-gradient(oklch(0.65 0.24 300.41 / 0.37), #00000085)",
            }}
          >
            {i === 0 ||
            i === 2 ||
            i === 4 ||
            i === 6 ||
            i === 7 ||
            i === 8 ||
            i === 14 ? (
              <motion.div
                animate={
                  showBoxBorderAnim &&
                  (i === 0 ||
                    i === 2 ||
                    i === 4 ||
                    i === 6 ||
                    i === 7 ||
                    i === 8 ||
                    i === 14)
                    ? {
                        top: ["0%", "0%", "0%", "0%", "0%"],
                        left: ["0%", "100%"],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatDelay: 10,
                  // delay: 9,
                }}
                onViewportEnter={() => {
                  setShowBoxBorderAnim(true);
                }}
                onViewportLeave={() => setShowBoxBorderAnim(false)}
                className="w-[100%] h-[100%] z-1 absolute  "
                style={{
                  backgroundImage:
                    "linear-gradient(rgb(255, 255, 255), rgb(124, 40, 213), rgb(255, 255, 255))",
                }}
              />
            ) : (
              ""
            )}
            <div
              className="w-[100%] h-[100%] relative z-2 p-5 shadow-none"
              style={{
                backgroundImage:
                  "radial-gradient(oklch(0.65 0.24 300.41 / 0.37), #00000085)",
              }}
            >
              {skill}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
