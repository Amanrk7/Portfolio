import { motion, AnimatePresence } from "framer-motion";
import { IoMdHand } from "react-icons/io";
import { RiScrollToBottomFill } from "react-icons/ri";
import { useEffect, useState } from "react";
import TypewriterText from "../../components/TypeWriter/TypewriterText";

const phrases = [
  "Aman...",
  "a Full Stack Dev...",
  "a React JS Dev...",
  "a Front End Dev...",
  "a Martial Artist...",
];

const letterDelay = 0.025;
const holdAfterTyping = 1200;

export default function Hero({ Scale, Opacity }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const phrase = phrases[index];
    const typingTime = phrase.length * letterDelay * 1000 + 350;
    const totalTime = typingTime + holdAfterTyping;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, totalTime);

    return () => clearInterval(timer);
  }, [index]);

  return (
    <motion.div
      className="h-screen flex flex-col items-center justify-center gap-6 sticky top-0"
      style={{ scale: Scale, opacity: Opacity }}
    >
      {/* Image badge */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
          transition: { duration: 1, delay: 0.6 },
        }}
        className="bg-[url(../../public/myImg.png)] h-[12rem] w-auto bg-no-repeat bg-contain bg-center flex items-end justify-center"
      >
        <div className="img_label text-amber-400 font-semibold text-xl p-3 rounded-4xl shadow backdrop-sepia-[.25] flex flex-wrap items-center bg-white/30 backdrop-sepia-50">
          Software Developer
        </div>
      </motion.div>

      {/* Hero text */}
      <div className="text-center p-5 gap-4 flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0 }}
          whileInView={{
            opacity: 1,
            transition: { duration: 1, delay: 0.6 },
          }}
          className="hero_h1 text-2xl md:text-1xl font-bold text-white flex items-center gap-2"
        >
          Hi! I&apos;m
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="ml-3"
            >
              <TypewriterText
                text={phrases[index]}
                letterDelay={letterDelay}
                pulseColor="#22d3ee"
                className="font-mono"
              />
            </motion.span>
          </AnimatePresence>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{
            opacity: 1,
            transition: { duration: 1, delay: 0.3 },
          }}
          className="hero_p max-w-prose text-[#ffffffad] text-base md:text-lg leading-relaxed "
        >
          Learning by building is my mantra. I love to create and innovate,
          whether it&apos;s through coding, designing, or exploring new
          technologies. I believe in the power of hands‑on experience to truly
          master new skills. Join me on this journey of continuous learning and
          discovery.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{
            opacity: 1,
            transition: { duration: 1, delay: 0.35 },
          }}
          className="flex gap-3"
        >
          <button className="hero_btns bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-white transition">
            <a href="#footer">Contact Me</a>
          </button>
          <button className="hero_btns bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white transition">
            <a
              target="_blank"
              href="https://drive.google.com/file/d/1OeP3EjeDSnEmlf3jLCak1l0bgAH0CUWH/view?usp=sharing"
            >
              Resume
            </a>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
          transition: { duration: 1, delay: 0.4 },
        }}
        className="relative bottom-0 left-0 w-full h-16 text-white flex justify-center items-center"
      >
        <a
          href="#projects"
          className="bg-gray-200 p-3 rounded-full text-gray-800 hover:bg-gray-300 transition-colors animate-pulse"
        >
          <RiScrollToBottomFill size={24} />
        </a>
      </motion.div>
    </motion.div>
  );
}
