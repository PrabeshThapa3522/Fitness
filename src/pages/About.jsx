import React from "react";
import {FaInstagram, FaFacebookF} from "react-icons/fa";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Dumbbell,
  HeartPulse,
  Target,
  Trophy,
  Clock,
  Car,
  ShowerHead,
  Users,
  Scan,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Zap,
} from "lucide-react";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

// Reusable animation wrapper
const Reveal = ({ children, className = "" }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    className={className}
  >
    {children}
  </motion.div>
);

const trainers = [
  {
    name: "James Wilson",
    role: "Strength & Conditioning",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=700&q=85",
    experience: "8+ Years Experience",
  },
  {
    name: "Sarah Mitchell",
    role: "Yoga & Flexibility",
    image:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=700&q=85",
    experience: "6+ Years Experience",
  },
  {
    name: "Michael Carter",
    role: "Cardio & Endurance",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=85",
    experience: "10+ Years Experience",
  },
];

const facilities = [
  {
    icon: Clock,
    title: "24/7 Gym Access",
    description: "Train whenever it fits your lifestyle with secure RFID access.",
  },
  {
    icon: Car,
    title: "Free Parking",
    description: "Convenient and hassle-free parking for all our members.",
  },
  {
    icon: ShowerHead,
    title: "Showers & Lockers",
    description: "Freshen up and securely store your belongings after training.",
  },
  {
    icon: HeartPulse,
    title: "Personal Training",
    description: "Get expert guidance from our accredited personal trainers.",
  },
  {
    icon: Sparkles,
    title: "Relaxing Sauna",
    description: "Take time to relax and unwind after your workout.",
  },
  {
    icon: Scan,
    title: "InBody Scans",
    description: "Track your body composition and monitor your progress.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "19",
    description: "Perfect for getting started on your fitness journey.",
    features: [
      "Gym access",
      "Essential equipment",
      "Group fitness classes",
      "Friendly gym community",
    ],
  },
  {
    name: "Plus",
    price: "29",
    description: "More flexibility and support for your goals.",
    features: [
      "Everything in Starter",
      "Premium group classes",
      "Fitness progress tracking",
      "InBody scan access",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "39",
    description: "The complete experience for serious fitness goals.",
    features: [
      "Everything in Plus",
      "Personal training support",
      "Priority class booking",
      "Premium wellness benefits",
    ],
  },
];

const About = () => {
  return (
    <main className="bg-[#101010] text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-[650px] md:min-h-[750px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=2000&q=90"
            alt="Modern GymPro fitness center"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full py-28">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-[#A3E635] uppercase tracking-[4px] text-sm font-semibold mb-6">
              <span className="w-8 h-[2px] bg-[#A3E635]" />
              More than just a gym
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-[0.95] tracking-tight">
              Build Your
              <span className="block text-[#A3E635]">Stronger</span>
              Tomorrow.
            </h1>

            <p className="text-gray-300 text-base md:text-lg mt-8 max-w-xl leading-relaxed">
              At GymPro, we believe fitness is not just about lifting weights.
              It's about building confidence, discovering your potential,
              and becoming the best version of yourself.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="/#membership"
                className="bg-[#A3E635] text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-white transition duration-300"
              >
                Explore Membership
                <ArrowUpRight size={20} />
              </a>

              <a
                href="#our-story"
                className="border border-white/40 px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition duration-300"
              >
                Discover Our Story
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#101010] to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section id="our-story" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1000&q=85"
                alt="GymPro training environment"
                className="w-full h-[450px] md:h-[580px] object-cover hover:scale-105 transition duration-700"
              />
            </div>

            <div className="absolute -bottom-7 -right-3 md:-right-8 bg-[#A3E635] text-black p-7 md:p-9 rounded-2xl">
              <p className="text-4xl md:text-5xl font-black">100%</p>
              <p className="font-semibold mt-1">Committed to You</p>
            </div>
          </Reveal>

          <Reveal className="md:pl-8">
            <span className="text-[#A3E635] font-bold uppercase tracking-[3px] text-sm">
              Who We Are
            </span>

            <h2 className="text-4xl md:text-6xl font-black uppercase mt-5 leading-tight">
              We Don't Just
              <span className="text-[#A3E635]"> Build Bodies.</span>
              <br />
              We Build Confidence.
            </h2>

            <p className="text-gray-400 mt-7 leading-8">
              GymPro is a fitness community designed to help people of
              every fitness level achieve more. Whether you're taking your
              first step into the gym or pushing towards your next big goal,
              we're here to support you.
            </p>

            <p className="text-gray-400 mt-4 leading-8">
              With modern equipment, accredited trainers, exciting group
              classes, and a welcoming community, we create an environment
              where progress becomes a lifestyle.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div>
                <Dumbbell className="text-[#A3E635] mb-3" size={30} />
                <h3 className="font-bold text-lg">Expert Training</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Professional guidance at every step.
                </p>
              </div>

              <div>
                <Users className="text-[#A3E635] mb-3" size={30} />
                <h3 className="font-bold text-lg">Real Community</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Motivation that keeps you moving.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="py-20 bg-[#A3E635] text-black px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center"
        >
          {[
            ["500+", "Happy Members"],
            ["15+", "Expert Trainers"],
            ["20+", "Weekly Classes"],
            ["24/7", "Gym Access"],
          ].map(([number, label]) => (
            <motion.div variants={fadeUp} key={label}>
              <h2 className="text-4xl md:text-6xl font-black">{number}</h2>
              <p className="font-semibold mt-2 text-sm md:text-base uppercase tracking-wider">
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              What Drives Us
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
              Our Purpose. <span className="text-[#A3E635]">Our Passion.</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-7">
            <Reveal>
              <div className="group h-full bg-[#1B1B1B] border border-white/5 rounded-2xl p-9 md:p-12 hover:border-[#A3E635]/50 transition duration-500">
                <div className="w-16 h-16 rounded-xl bg-[#A3E635]/10 flex items-center justify-center mb-8">
                  <Target className="text-[#A3E635]" size={34} />
                </div>
                <h3 className="text-3xl font-bold mb-5">Our Mission</h3>
                <p className="text-gray-400 leading-8">
                  To inspire and empower everyone to live a healthier,
                  stronger, and happier life through accessible fitness,
                  expert guidance, and a supportive community.
                </p>
                <ArrowUpRight
                  className="text-[#A3E635] mt-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition"
                  size={30}
                />
              </div>
            </Reveal>

            <Reveal>
              <div className="group h-full bg-[#1B1B1B] border border-white/5 rounded-2xl p-9 md:p-12 hover:border-[#A3E635]/50 transition duration-500">
                <div className="w-16 h-16 rounded-xl bg-[#A3E635]/10 flex items-center justify-center mb-8">
                  <Trophy className="text-[#A3E635]" size={34} />
                </div>
                <h3 className="text-3xl font-bold mb-5">Our Vision</h3>
                <p className="text-gray-400 leading-8">
                  To become a leading fitness destination recognized for
                  innovation, outstanding service, and making a lasting
                  positive impact on our community.
                </p>
                <ArrowUpRight
                  className="text-[#A3E635] mt-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition"
                  size={30}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section className="py-24 px-6 bg-[#151515]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-14">
            <div>
              <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
                Meet The Experts
              </span>
              <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
                Train With The <span className="text-[#A3E635]">Best.</span>
              </h2>
            </div>
            <p className="text-gray-400 max-w-sm leading-7">
              Great results start with great guidance. Meet the people
              dedicated to helping you reach your fitness goals.
            </p>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {trainers.map((trainer, index) => (
              <motion.div
                variants={fadeUp}
                key={trainer.name}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl h-[420px]">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 p-7">
                    <span className="text-[#A3E635] text-xs uppercase tracking-widest font-bold">
                      {trainer.experience}
                    </span>
                    <h3 className="text-2xl font-bold mt-2">
                      {trainer.name}
                    </h3>
                    <p className="text-gray-300 mt-1">{trainer.role}</p>
                  </div>

                  <div className="absolute top-5 right-5 bg-[#A3E635] text-black rounded-full p-3">
                    <ArrowUpRight size={22} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              The GymPro Experience
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
              Everything You <span className="text-[#A3E635]">Need.</span>
            </h2>
            <p className="text-gray-400 mt-5 max-w-xl mx-auto">
              More than equipment. We provide the facilities and support
              you need to make every workout count.
            </p>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {facilities.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  variants={fadeUp}
                  key={item.title}
                  whileHover={{ y: -7 }}
                  className="bg-[#1B1B1B] p-8 rounded-2xl border border-white/5 hover:border-[#A3E635]/40 transition duration-300"
                >
                  <Icon className="text-[#A3E635] mb-6" size={35} />
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-7 text-sm">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="py-24 px-6 bg-[#151515]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              Find Your Fit
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
              Choose Your <span className="text-[#A3E635]">Plan.</span>
            </h2>
            <p className="text-gray-400 mt-5">
              Simple membership options to match your fitness journey.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-7 items-stretch">
            {plans.map((plan) => (
              <Reveal key={plan.name}>
                <div
                  className={`relative h-full rounded-2xl p-8 md:p-9 border transition duration-300 hover:-translate-y-2 ${
                    plan.popular
                      ? "bg-[#A3E635] text-black border-[#A3E635]"
                      : "bg-[#202020] text-white border-white/10"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute top-5 right-5 bg-black text-[#A3E635] text-xs font-bold px-4 py-2 rounded-full">
                      MOST POPULAR
                    </span>
                  )}

                  <h3 className="text-2xl font-black">{plan.name}</h3>
                  <p className={`mt-3 text-sm leading-6 ${
                    plan.popular ? "text-black/70" : "text-gray-400"
                  }`}>
                    {plan.description}
                  </p>

                  <div className="flex items-end gap-1 mt-9 mb-8">
                    <span className="text-5xl font-black">${plan.price}</span>
                    <span className={`mb-2 ${
                      plan.popular ? "text-black/70" : "text-gray-400"
                    }`}>
                      / week
                    </span>
                  </div>

                  <div className={`h-px mb-8 ${
                    plan.popular ? "bg-black/20" : "bg-white/10"
                  }`} />

                  <div className="space-y-5">
                    {plan.features.map((feature) => (
                      <div className="flex items-center gap-3" key={feature}>
                        <CheckCircle2
                          size={19}
                          className={plan.popular ? "text-black" : "text-[#A3E635]"}
                        />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="/#contact"
                    className={`mt-10 w-full py-4 rounded-full flex justify-center items-center gap-2 font-bold transition ${
                      plan.popular
                        ? "bg-black text-white hover:bg-white hover:text-black"
                        : "bg-[#A3E635] text-black hover:bg-white"
                    }`}
                  >
                    Get Started <ArrowRight size={18} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR CLASSES */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              Find Your Energy
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mt-5 leading-tight">
              More Ways To
              <span className="text-[#A3E635]"> Move.</span>
            </h2>
            <p className="text-gray-400 mt-7 leading-8">
              Discover a variety of group classes designed to challenge,
              energize, and motivate you. There is something for every
              fitness level and every goal.
            </p>

            <div className="flex flex-wrap gap-3 mt-9">
              {["HIIT", "Strength", "Yoga", "Spin", "Pilates"].map((name) => (
                <span
                  key={name}
                  className="px-6 py-3 rounded-full border border-white/20 text-sm font-semibold hover:bg-[#A3E635] hover:text-black hover:border-[#A3E635] transition duration-300"
                >
                  {name}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="relative">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1000&q=85"
              alt="Group fitness training"
              className="w-full h-[450px] object-cover rounded-2xl"
            />
            <div className="absolute -bottom-6 -left-5 bg-[#A3E635] text-black p-6 rounded-xl">
              <Zap size={30} />
              <p className="font-black text-xl mt-2">Find Your Power</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="relative py-28 px-6">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=85"
            alt="Gym interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>

        <Reveal className="relative max-w-5xl mx-auto text-center">
          <span className="text-[#A3E635] uppercase tracking-[3px] font-bold text-sm">
            Your Journey Starts Here
          </span>

          <h2 className="text-5xl md:text-7xl font-black uppercase mt-6 leading-tight">
            Stop Waiting.
            <span className="block text-[#A3E635]">Start Becoming.</span>
          </h2>

          <p className="text-gray-300 max-w-xl mx-auto mt-7 leading-8">
            Your goals are waiting. Join a community that pushes you
            forward and helps you become stronger every day.
          </p>

          <a
            href="/#contact"
            className="inline-flex items-center gap-3 mt-10 px-9 py-5 rounded-full bg-[#A3E635] text-black font-black hover:bg-white transition duration-300"
          >
            Join GymPro Today <ArrowRight size={21} />
          </a>

          <div className="grid sm:grid-cols-3 gap-8 mt-20 pt-12 border-t border-white/20 text-left">
            <div>
              <MapPin className="text-[#A3E635] mb-3" />
              <h3 className="font-bold mb-2">Visit Us</h3>
              <p className="text-gray-400 text-sm leading-6">
                Unit 2/11 Sample St, Brookvale NSW 2100
              </p>
            </div>

            <div>
              <Phone className="text-[#A3E635] mb-3" />
              <h3 className="font-bold mb-2">Call Us</h3>
              <p className="text-gray-400 text-sm">
                +977-9860157528
              </p>
            </div>

            <div>
              <Mail className="text-[#A3E635] mb-3" />
              <h3 className="font-bold mb-2">Email Us</h3>
              <p className="text-gray-400 text-sm">
                hello@gympro.com.np
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-5 mt-10">
            <a
            href="https://instagram.com"
            aria-label="Instagram"
            className="p-3 rounded-full border border-white/20 hover:bg-[#A3E635] hover:text-black transition"
            >
            Instagram
            </a>

           <a
            href="https://facebook.com"
            aria-label="Facebook"
          className="p-3 rounded-full border border-white/20 hover:bg-[#A3E635] hover:text-black transition"
            >
            Facebook
          </a>
        </div>
        </Reveal>
      </section>

    </main>
  );
};

export default About;
