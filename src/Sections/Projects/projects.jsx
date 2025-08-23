import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "../../Data/projectData";
import { useRef, useState } from "react";
import Card from "../../components/Card/card";

export default function Projects() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
        transition: {
          duration: 1,
          delay: 0.25,
        },
      }}
      ref={container}
      className="relative ease-in-out opacity-0 z-9 md:w-inherit md:text-sm"
      id="projects"
      style={{
        width: "100%",
      }}
    >
      <motion.h1
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        id="work"
        className={`projects_header sticky top-30
         w-full text-center text-amber-400 font-semibold text-xl p-3 `}
        style={{ fontWeight: "900" }}
      >
        Work
      </motion.h1>
      {projects.map((project, i) => {
        const targetScale = 1 - (projects.length - i) * 0.05;
        return (
          <Card
            key={`p_${i}`}
            i={i}
            {...project}
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </motion.div>
  );
}
