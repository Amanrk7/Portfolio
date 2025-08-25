import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { MdClose } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Nav() {
  const [isMenuActive, setMenuActive] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: 1,
        transition: { duration: 1, delay: 0.4 },
      }}
      className="text-white justify-between items-center flex w-[70%] sticky rounded p-5 backdrop-blur-[8px] brightness-[0.5] bg-gray-150 flex-wrap z-10 rounded-3xl top-[1rem]"
    >
      <div className="">
        <h1
          className="logoName bold text-4xl"
          style={{
            textShadow: "-7px -3px 6px #ffffff",
          }}
        >
          <Link
            id="logo"
            to="
          #"
          >
            Aman
          </Link>
        </h1>
      </div>
      <div className="nav_links flex flex-wrap">
        <ul
          id="navs_big_screens"
          className={`navs_big_screens justify-between items-center flex gap-10 flex-wrap`}
        >
          <li>
            <a href="#work">work</a>
          </li>
          <li>
            <a href="#skills">skills</a>
          </li>
          <li>
            <a href="#footer">contact</a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/aman-rk-5059961b8/"
              target="_blank"
            >
              <FaLinkedin />{" "}
            </a>
          </li>
          <li>
            <a href="https://github.com/Amanrk7" target="_blank">
              <FaGithub />
            </a>
          </li>
        </ul>
        {/* -------tablets, mobile screens-------*/}
        <button
          className="menu"
          onClick={() => setMenuActive(!isMenuActive)}
          style={{ cursor: "pointer" }}
        >
          {isMenuActive ? <MdClose /> : <HiOutlineMenuAlt4 />}
        </button>
      </div>

      {/* --------------mobile, tab, menu links ----------- */}
      <ul
        className={`mobile_nav absolute z-999 w-[80%] ${
          isMenuActive ? "left-0 h-screen" : "-left-[200%] h-0"
        } justify-between items-center gap-10 flex-wrap flex-col items-center justify-center flex rounded-xl
top-0 `}
        style={{
          transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
          backgroundColor: "#2b2b2b",
        }}
      >
        <li>
          <a href="#work">work</a>
        </li>
        <li>
          <a href="#skills">skills</a>
        </li>
        <li>
          <a href="#footer">contact</a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/aman-rk-5059961b8/"
            target="_blank"
          >
            <FaLinkedin />{" "}
          </a>
        </li>
        <li>
          <a href="https://github.com/Amanrk7" target="_blank">
            <FaGithub />
          </a>
        </li>
      </ul>
    </motion.nav>
  );
}
