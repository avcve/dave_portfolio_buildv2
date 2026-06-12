import { motion } from "framer-motion";
import { styles } from "../styles";

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.578.192l-8.533 7.701-.332 4.965c.487 0 .702-.223.974-.485l2.336-2.27 4.862 3.593c.896.495 1.543.239 1.766-.83l3.19-15.024c.326-1.306-.5-1.9-1.355-1.515z"/>
  </svg>
);

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full bg-black-200 border-t border-[#4d9fff]/10 py-8 relative z-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 px-6 sm:px-16">
        
        {/* Left Side: Credit Text */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-secondary text-[14px] font-medium tracking-wide text-center md:text-left">
            made by your Ace card -{" "}
            <span className="text-white hover:text-[#4d9fff] transition-colors duration-300 font-semibold cursor-pointer">
              Avcve
            </span>
          </p>
          <p className="text-secondary/50 text-[12px] text-center md:text-left">
            &copy; {new Date().getFullYear()} Dave. All rights reserved.
          </p>
        </div>

        {/* Right Side: Social Media Links */}
        <div className="flex items-center gap-4">
          {/* X (Twitter) Link */}
          <motion.a
            href="https://x.com/Braves_shadow16"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/40 text-secondary hover:text-white transition-all duration-300 shadow-md hover:shadow-white/5"
            aria-label="X (formerly Twitter)"
          >
            <XIcon />
          </motion.a>

          {/* Telegram Link */}
          <motion.a
            href="https://t.me/avcve001"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center p-3 rounded-full bg-[#229ED9]/5 hover:bg-[#229ED9]/15 border border-[#229ED9]/10 hover:border-[#229ED9]/40 text-secondary hover:text-[#229ED9] transition-all duration-300 shadow-md hover:shadow-[#229ED9]/10"
            aria-label="Telegram"
          >
            <TelegramIcon />
          </motion.a>
        </div>

      </div>
    </motion.footer>
  );
};

export default Footer;
