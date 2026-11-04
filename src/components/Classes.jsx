import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Flame,
  Dumbbell,
  HeartPulse,
  Bike,
  Activity,
  Clock,
} from "lucide-react";

const classes = [
  {
    number: "01",
    name: "HIIT",
    subtitle: "Push Beyond Limits",
    description:
      "High-intensity interval training designed to burn calories, improve endurance, and challenge your limits.",
    level: "All Levels",
    duration: "45 Minutes",
    icon: Flame,
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=900&q=85",
  },
  {
    number: "02",
    name: "Strength",
    subtitle: "Build Your Power",
    description:
      "Develop muscle, increase strength, and build a stronger body through structured resistance training.",
    level: "All Levels",
    duration: "60 Minutes",
    icon: Dumbbell,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&q=85",
  },
  {
    number: "03",
    name: "Yoga",
    subtitle: "Find Your Balance",
    description:
      "Improve flexibility, balance, and mental wellness through mindful movement and controlled breathing.",
    level: "Beginner Friendly",
    duration: "50 Minutes",
    icon: HeartPulse,
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=85",
  },
  {
    number: "04",
    name: "Spin",
    subtitle: "Ride The Energy",
    description:
      "An intense indoor cycling experience that improves cardiovascular fitness, stamina, and endurance.",
    level: "All Levels",
    duration: "45 Minutes",
    icon: Bike,
    image:
      "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=900&q=85",
  },
  {
    number: "05",
    name: "Pilates",
    subtitle: "Strength With Control",
    description:
      "Build core strength, improve posture, and develop flexibility through controlled, low-impact movements.",
    level: "Beginner Friendly",
    duration: "50 Minutes",
    icon: Activity,
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&q=85",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Classes = () => {
  return (
    <main className="bg-[#101010] text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-[480px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=85"
            alt="Gym fitness training"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative max-w-7xl mx-auto px-6 py-28 w-full"
        >
          <span className="flex items-center gap-3 text-[#A3E635] uppercase tracking-[4px] font-bold text-sm">
            <span className="w-8 h-[2px] bg-[#A3E635]" />
            Train Your Way
          </span>

          <h1 className="text-5xl md:text-8xl font-black uppercase leading-[0.95] mt-7">
            Find Your
            <span className="block text-[#A3E635]">Strength.</span>
          </h1>

          <p className="text-gray-300 max-w-xl mt-7 text-base md:text-lg leading-8">
            From high-energy workouts to mindful movement, discover
            fitness classes designed to challenge you, inspire you,
            and help you grow stronger.
          </p>

          <a
            href="#class-list"
            className="inline-flex items-center gap-3 bg-[#A3E635] text-black font-bold px-8 py-4 rounded-full mt-9 hover:bg-white transition duration-300"
          >
            Explore Our Classes
            <ArrowRight size={20} />
          </a>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between md:items-end gap-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-[#A3E635] uppercase tracking-[3px] font-bold text-sm">
              Explore Our Programs
            </span>

            <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
              More Than Just
              <span className="text-[#A3E635]"> A Workout.</span>
            </h2>
          </motion.div>

          <p className="text-gray-400 max-w-md leading-8">
            Every class has a purpose. Find the right training style
            for your goals, your energy, and your fitness journey.
          </p>
        </div>
      </section>

      {/* CLASS CARDS */}
      <section id="class-list" className="px-6 pb-28">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {classes.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5 hover:border-[#A3E635]/50 transition duration-500"
              >
                {/* Image */}
                <div className="relative h-[280px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name} fitness class`}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  <span className="absolute top-5 left-5 text-white/70 font-bold text-sm tracking-widest">
                    CLASS {item.number}
                  </span>

                  <div className="absolute top-5 right-5 bg-[#A3E635] text-black p-3 rounded-full">
                    <Icon size={22} />
                  </div>

                  <h3 className="absolute bottom-5 left-6 text-3xl font-black uppercase">
                    {item.name}
                  </h3>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h4 className="text-[#A3E635] font-bold text-sm uppercase tracking-wider">
                    {item.subtitle}
                  </h4>

                  <p className="text-gray-400 text-sm leading-7 mt-4 min-h-[84px]">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-white/10 text-xs text-gray-400">
                    <span className="flex items-center gap-2">
                      <Clock size={15} className="text-[#A3E635]" />
                      {item.duration}
                    </span>

                    <span className="flex items-center gap-2">
                      <Activity size={15} className="text-[#A3E635]" />
                      {item.level}
                    </span>
                  </div>

                  <a
                    href="/#contact"
                    className="flex items-center justify-between mt-7 text-white font-bold group/link"
                  >
                    <span className="group-hover/link:text-[#A3E635] transition">
                      Join This Class
                    </span>

                    <ArrowUpRight
                      size={21}
                      className="text-[#A3E635] group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition"
                    />
                  </a>
                </div>
              </motion.div>
            );
          })}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative py-28 px-6">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1800&q=85"
            alt="Fitness training"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto text-center"
        >
          <span className="text-[#A3E635] uppercase tracking-[3px] font-bold text-sm">
            Your Next Chapter Starts Here
          </span>

          <h2 className="text-4xl md:text-7xl font-black uppercase mt-6 leading-tight">
            Make Every
            <span className="block text-[#A3E635]">Movement Count.</span>
          </h2>

          <p className="text-gray-300 max-w-xl mx-auto mt-7 leading-8">
            Choose your class, challenge yourself, and become stronger
            with every session. Your fitness journey starts today.
          </p>

          <a
            href="/#membership"
            className="inline-flex items-center gap-3 bg-[#A3E635] text-black font-bold px-9 py-5 rounded-full mt-10 hover:bg-white transition duration-300"
          >
            Explore Membership
            <ArrowUpRight size={21} />
          </a>
        </motion.div>
      </section>

    </main>
  );
};

export default Classes;
