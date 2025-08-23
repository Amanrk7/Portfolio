import "./card.css";
import { useTransform, motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { BsArrowUpRightCircleFill } from "react-icons/bs";

const Card = ({
  i,
  name,
  desc,
  img,
  git_link,
  live_link,
  bG,
  progress,
  range,
  targetScale,
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="cardContainer" id="cardContainer">
      <motion.div
        style={{
          backgroundColor: bG,
          scale,
          top: `calc(-1vh + ${i * 25}px)`,
        }}
        className="card"
        id="card"
      >
        <h2>{name}</h2>
        <div id="body" className="body">
          <div id="description" className=" description items-start">
            <p>{desc}</p>
            <div className="w-full flex justify-start items-center gap-5 p-0 mt-5">
              <span
                className="text-sm p-2 rounded-xl align-middle flex flex-wrap items-center bg-[#00000094] hover:bg-[#000000c4] cursor-pointer"
                style={{ color: bG }}
              >
                <BsArrowUpRightCircleFill />
                <a className="card_links" href={live_link} target="_blank">
                  live
                </a>
              </span>
              <span
                className="text-sm p-2 rounded-xl align-middle flex flex-wrap items-center bg-[#00000094] hover:bg-[#000000c4] cursor-pointer"
                style={{ color: bG }}
              >
                <BsArrowUpRightCircleFill />
                <a className="card_links" href={git_link} target="_blank">
                  Github
                </a>
              </span>
            </div>
          </div>

          <div id="imageContainer" className="imageContainer">
            <motion.div className="inner" style={{ scale: imageScale }}>
              {/* <Image fill src={`/images/${src}`} alt="image" /> */}
              <img src={img} alt="project" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Card;
