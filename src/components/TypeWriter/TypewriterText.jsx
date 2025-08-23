// TypewriterText.jsx
import { motion } from "framer-motion";

export default function TypewriterText({
  text,
  letterDelay = 0.025,
  pulseColor = "#22d3ee",
  className = "",
  showCursor = true,
}) {
  const chars = text.split("");

  return (
    <span
      className={`hero_h1_span inline-flex items-center whitespace-pre tracking-tight font-semibold ${className}`}
    >
      {chars.map((char, index) => {
        const displayChar = char === " " ? "\u00A0" : char;
        return (
          <motion.span
            key={`${text}-${index}`}
            initial={{ opacity: 0, color: "#fff" }}
            animate={{ opacity: 1, color: ["#fff", pulseColor, "#fff"] }}
            transition={{
              delay: index * letterDelay,
              duration: 0.45,
              ease: "easeInOut",
            }}
          >
            {displayChar}
          </motion.span>
        );
      })}

      {showCursor && (
        <motion.span
          // className="ml-1"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        >
          |
        </motion.span>
      )}
    </span>
  );
}
