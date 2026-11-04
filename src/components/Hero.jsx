import { motion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#101010] text-white flex items-center"
    >
      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-lime-400/10 blur-[160px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-lime-400/5 blur-[150px]" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-10 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-5 items-center">

        {/* Left Content */}
        <div className="relative z-20 text-center lg:text-left">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span className="w-10 h-[2px] bg-lime-400" />

            <p className="text-lime-400 text-sm sm:text-base font-bold tracking-[5px] uppercase">
              Welcome to GymPro
            </p>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold uppercase leading-[1.05] tracking-tight"
          >
            Build Your
            <br />
            <span className="text-lime-400">Best</span> Version
            <br />
            Of Yourself.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-7 max-w-lg mx-auto lg:mx-0 text-gray-400 text-sm sm:text-base leading-8"
          >
            Transform your body, challenge your limits, and achieve
            your fitness goals with expert trainers, premium equipment,
            and a community that keeps you motivated.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start items-center gap-5 mt-9"
          >
            <motion.a
              href="#memberships"
              whileHover={{
                scale: 1.06,
                boxShadow: "0 0 30px rgba(163,230,53,0.35)",
              }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-lime-400 text-black px-8 py-4 rounded-lg text-sm font-extrabold tracking-widest uppercase hover:bg-lime-300 transition duration-300"
            >
              Join Now <FaArrowRight />
            </motion.a>

            <a
              href="#about"
              className="inline-flex items-center gap-3 text-white font-bold text-sm uppercase tracking-widest hover:text-lime-400 transition duration-300"
            >
              <span className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center text-lime-400 hover:border-lime-400 transition">
                <FaPlay className="text-xs ml-1" />
              </span>
              Explore More
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="flex justify-center lg:justify-start gap-10 sm:gap-14 mt-14 pt-8 border-t border-white/10 max-w-lg mx-auto lg:mx-0"
          >
            <div>
              <h3 className="text-3xl font-extrabold text-lime-400">
                10+
              </h3>
              <p className="text-gray-500 text-xs uppercase tracking-wider mt-2">
                Expert Trainers
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-lime-400">
                50+
              </h3>
              <p className="text-gray-500 text-xs uppercase tracking-wider mt-2">
                Fitness Programs
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-lime-400">
                24/7
              </h3>
              <p className="text-gray-500 text-xs uppercase tracking-wider mt-2">
                Motivation
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative flex justify-center items-center min-h-[420px] md:min-h-[600px]"
        >
          {/* Background Circle */}
          <div className="absolute w-[300px] h-[300px] sm:w-[430px] sm:h-[430px] lg:w-[500px] lg:h-[500px] rounded-full bg-lime-400/5 blur-2xl" />

          {/* Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[300px] h-[300px] sm:w-[430px] sm:h-[430px] lg:w-[500px] lg:h-[500px] rounded-full border border-lime-400/40 border-dashed"
          />

          {/* Inner Circle */}
          <div className="absolute w-[260px] h-[260px] sm:w-[370px] sm:h-[370px] lg:w-[430px] lg:h-[430px] rounded-full border border-lime-400/20" />

          {/* Athlete Image */}
          <motion.img
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            // src="/images/epx-hero-athlete-crop.png"
            src ="https://i.scdn.co/image/ab67616d00001e02da2b89246720f661673d7fc3"
            alt="Athlete training at GymPro"
            className="relative z-10 w-full max-w-[550px] h-[430px] sm:h-[550px] object-contain object-bottom drop-shadow-[0_15px_35px_rgba(163,230,53,0.12)]"
          />

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute bottom-12 right-0 sm:right-5 z-20 bg-[#191919] border border-lime-400/40 rounded-xl p-4 shadow-2xl"
          >
            <p className="text-lime-400 text-2xl font-extrabold">
              NO LIMITS.
            </p>
            <p className="text-gray-400 text-xs tracking-widest uppercase mt-1">
              Just Results.
            </p>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom Decorative Text */}
      <div className="absolute bottom-5 left-10 hidden lg:block">
        <p className="text-white/20 text-xs uppercase tracking-[5px]">
          Train Hard · Stay Strong · Be Unstoppable
        </p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-7 right-10 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-gray-500 text-[10px] uppercase tracking-[3px]">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-lime-400" />
      </motion.div>

    </section>
  );
};

export default Hero;
