import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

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

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const getPreloadedText = () => {
    const nameVal = form.name.trim() || "____";
    const fromVal = form.email.trim() || "____";
    const descVal = form.message.trim() || "___";
    return `hello i am ${nameVal} from ${fromVal} we want to ${descVal}`;
  };

  const handleXClick = () => {
    const text = getPreloadedText();
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
        window.open("https://x.com/Daveexbt", "_blank");
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
        window.open("https://x.com/Daveexbt", "_blank");
      });
  };

  const tgUrl = `https://t.me/daveexbtt?text=${encodeURIComponent(getPreloadedText())}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_xclgxas",
        "template_g9a4e57",
        {
          from_name: form.name,
          to_name: "Dave",
          from_email: form.email,
          to_email: "udofiadavid1230@gmail.com",
          message: form.message,
        },
        "y7JLViQzBNdtLB17n"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thanks, I will get back to you ASAP 😉");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.log(error);
          alert("Something went wrong!");
        }
      );
  };

  return (
    <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.7] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in Touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>

          {/* Live Message Preview Card */}
          <div className="bg-[#0f0f15] border border-white/5 p-4 rounded-xl flex flex-col gap-1.5">
            <span className="text-secondary text-[10px] uppercase tracking-wider font-semibold">Preloaded Message Preview</span>
            <p className="text-white/80 text-[13px] italic break-words leading-relaxed font-mono">
              "{getPreloadedText()}"
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <button
              type="submit"
              className="bg-tertiary py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl hover:bg-tertiary/80 transition-all duration-300"
            >
              {loading ? "Sending Email..." : "Send Email"}
            </button>

            <div className="flex items-center my-2">
              <div className="flex-1 h-[1px] bg-white/10"></div>
              <p className="px-4 text-secondary text-[11px] font-medium tracking-wider uppercase">Or message directly</p>
              <div className="flex-1 h-[1px] bg-white/10"></div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              {/* Telegram Link */}
              <a
                href={tgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 bg-[#229ED9]/10 hover:bg-[#229ED9]/20 border border-[#229ED9]/30 hover:border-[#229ED9] text-[#229ED9] hover:text-white py-3 px-6 rounded-xl font-bold transition-all duration-300 shadow-md hover:shadow-[#229ED9]/20 hover:scale-[1.02]"
              >
                <TelegramIcon />
                <span>Telegram DM</span>
              </a>

              {/* X Link */}
              <button
                type="button"
                onClick={handleXClick}
                className="flex-1 flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white text-secondary hover:text-white py-3 px-6 rounded-xl font-bold transition-all duration-300 shadow-md hover:shadow-white/5 hover:scale-[1.02]"
              >
                <XIcon />
                <span>X (Twitter) DM</span>
              </button>
            </div>

            {copied && (
              <p className="text-emerald-400 text-xs text-center mt-1 animate-pulse">
                ✓ Preloaded text copied to clipboard! Opening X...
              </p>
            )}
          </div>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
