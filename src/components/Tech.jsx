import { SectionWrapper } from "../hoc";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

const platforms = [
  { name: "X (Twitter)", color: "#000000", bg: "#ffffff" },
  { name: "Telegram", color: "#ffffff", bg: "#229ED9" },
  { name: "Discord", color: "#ffffff", bg: "#5865F2" },
  { name: "Notion", color: "#000000", bg: "#ffffff" },
  { name: "Dune Analytics", color: "#ffffff", bg: "#E84142" },
  { name: "DEXTools", color: "#ffffff", bg: "#1a1a2e" },
  { name: "Birdeye", color: "#ffffff", bg: "#0c3547" },
  { name: "Google Workspace", color: "#ffffff", bg: "#4285F4" },
  { name: "GMGN", color: "#ffffff", bg: "#111827" },
  { name: "Dune Analytics", color: "#ffffff", bg: "#FF4444" },
  { name: "Jupiter", color: "#000000", bg: "#C7F284" },
  { name: "Photon", color: "#ffffff", bg: "#7B2FBE" },
];

const uniquePlatforms = [
  { name: "X (Twitter)", color: "#000000", bg: "#e7e7e7" },
  { name: "Telegram", color: "#ffffff", bg: "#229ED9" },
  { name: "Discord", color: "#ffffff", bg: "#5865F2" },
  { name: "Notion", color: "#ffffff", bg: "#1a1a1a" },
  { name: "Dune Analytics", color: "#ffffff", bg: "#FF4444" },
  { name: "DEXTools", color: "#ffffff", bg: "#1a1a2e" },
  { name: "Birdeye", color: "#ffffff", bg: "#0c3547" },
  { name: "Google Workspace", color: "#ffffff", bg: "#4285F4" },
  { name: "GMGN", color: "#ffffff", bg: "#22c55e" },
  { name: "Jupiter", color: "#000000", bg: "#C7F284" },
  { name: "Photon", color: "#ffffff", bg: "#7B2FBE" },
  { name: "Spaces", color: "#ffffff", bg: "#000000" },
];

const Tech = () => {
  return (
    <div className="mt-10">
      <motion.div variants={textVariant()}>
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">What I use</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Tools & Platforms.</h2>
      </motion.div>
      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-10 flex flex-wrap gap-4"
      >
        {uniquePlatforms.map((p, i) => (
          <div
            key={i}
            style={{ backgroundColor: p.bg, color: p.color }}
            className="px-6 py-3 rounded-full text-[15px] font-semibold shadow-lg tracking-wide"
          >
            {p.name}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Tech, "");
