import React from 'react';
import { Tilt } from "react-tilt";
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const serviceCards = [
  {
    title: "Web3 Marketer",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4d9fff" strokeWidth="1.5" className="w-16 h-16">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Community Builder",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4d9fff" strokeWidth="1.5" className="w-16 h-16">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "CT Creator & Space Host",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4d9fff" strokeWidth="1.5" className="w-16 h-16">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
  },
  {
    title: "User Acquisition Specialist",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4d9fff" strokeWidth="1.5" className="w-16 h-16">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

const ServiceCard = ({ index, title, icon }) => (
  <Tilt options={{ max: 45, scale: 1, speed: 450 }} className="w-full xs:w-[250px] sm:w-[250px]">
    <motion.div
      variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
      className="w-full p-[1px] rounded-[20px] shadow-card"
      style={{ background: "linear-gradient(90.13deg, #4d9fff 1.9%, #c0c8d8 97.5%)" }}
    >
      <div className="bg-[#0d1117] rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        {icon}
        <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <div className="relative z-10 bg-transparent" style={{ paddingTop: '30px' }}>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I'm Dave — a Web3 marketer and community builder with a proven track record of driving growth, user acquisition, and engagement across memecoins, NFTs, DeFi, gaming, and casino projects. I've pushed market caps from thousands to hundreds of thousands, referred 100+ users in single campaigns, and built some of the most active communities in the space. Skilled in content creation, KOL marketing, X Space hosting, and building high-performing communities that deliver real results — not just noise.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {serviceCards.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");
