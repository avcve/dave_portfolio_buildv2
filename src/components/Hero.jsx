import { motion } from 'framer-motion';
import { styles } from '../styles';
import ComputersCanvas from './canvas/Computers';

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">
      <div className={`${styles.paddingX} max-w-7xl mx-auto w-full h-full flex md:flex-row flex-col justify-between items-center gap-5 relative z-10`}>
        <div className="flex flex-row items-start gap-5 w-full md:w-1/2 pt-[120px] md:pt-0">
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-[#4d9fff]" />
            <div className="w-1 sm:h-48 h-32 bg-gradient-to-b from-[#4d9fff] via-[#6ab0f5] to-transparent" />
          </div>

          <div>
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hi, I'm <span className="text-[#4d9fff]">Dave</span>
            </h1>
            <p className={`${styles.heroSubText} mt-2 text-gray-200`}>
              Marketer · <span className="text-[#4d9fff]">Community Builder</span> · CT Creator · Degen
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex-1 md:h-[80%] lg:h-[90%] flex justify-center items-center relative z-0">
          <ComputersCanvas />
        </div>
      </div>

      <div className="absolute bottom-5 xs:bottom-10 w-full flex justify-center items-center z-20 pointer-events-none">
        <a href="#about" className="pointer-events-auto">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-[#4d9fff]/40 flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
              className="w-3 h-3 rounded-full bg-[#4d9fff] mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
