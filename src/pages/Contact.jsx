import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  Dumbbell,
 
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    interest: "",
    preferredTime: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      await emailjs.send(
        "service_efhkl9h",
        "template_kgcucyg",
        form,
        "UnpNHe9MgYyw83DG8"
      );

      toast.success("Message sent successfully!", {
        duration: 5000,
      });

      setForm({
        name: "",
        email: "",
        interest: "",
        preferredTime: "",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS Error:", err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Gym",
      value: "Swyambhu, Kathmandu, Nepal",
    },
    {
      icon: Phone,
      title: "Give Us A Call",
      value: "+977-9860157528",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "hello@gympro.com.np",
    },
    {
      icon: Clock,
      title: "Opening Hours",
      value: "Mon – Fri: 5:30 AM – 10:00 PM\nSat – Sun: 6:00 AM – 8:00 PM",
    },
  ];

  const inputStyle =
    "w-full bg-[#242424] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-[#A3E635] focus:ring-1 focus:ring-[#A3E635]/30 transition duration-300";

  const labelStyle =
    "block text-sm font-semibold text-gray-300 mb-3";

  return (
    <main className="bg-[#101010] text-white overflow-hidden">

      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: "#222222",
            color: "#ffffff",
            border: "1px solid #333333",
          },
        }}
      />

      {/* HERO SECTION */}
      <section className="relative min-h-[430px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=85"
            alt="GymPro fitness center"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative max-w-7xl mx-auto px-6 py-28 w-full"
        >
          <span className="flex items-center gap-3 text-[#A3E635] uppercase tracking-[4px] text-sm font-bold">
            <span className="w-8 h-[2px] bg-[#A3E635]" />
            Get In Touch
          </span>

          <h1 className="text-5xl md:text-8xl font-black uppercase leading-[0.95] mt-7">
            Let's Talk.
            <span className="block text-[#A3E635]">
              Let's Grow.
            </span>
          </h1>

          <p className="text-gray-300 max-w-xl mt-7 text-base md:text-lg leading-8">
            Have questions about memberships, personal training, or
            our fitness classes? We'd love to hear from you.
            Let's take the first step together.
          </p>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12">

          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              Contact Information
            </span>

            <h2 className="text-4xl md:text-5xl font-black uppercase leading-tight mt-5">
              We're Here
              <span className="text-[#A3E635]"> For You.</span>
            </h2>

            <p className="text-gray-400 leading-8 mt-6">
              Whether you're interested in joining GymPro, booking
              a gym tour, or simply have a question, our team is
              ready to help you.
            </p>

            {/* CONTACT DETAILS */}
            <div className="space-y-7 mt-12">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-5 group"
                  >
                    <div className="w-14 h-14 shrink-0 rounded-xl bg-[#A3E635]/10 flex items-center justify-center group-hover:bg-[#A3E635] transition duration-300">
                      <Icon
                        size={25}
                        className="text-[#A3E635] group-hover:text-black transition"
                      />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-7 mt-2 whitespace-pre-line">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-14 pt-8 border-t border-white/10">
              <h3 className="font-bold mb-5">Follow Our Journey</h3>

              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 hover:bg-[#A3E635] hover:text-black hover:border-[#A3E635] transition duration-300"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://facebook.com"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 hover:bg-[#A3E635] hover:text-black hover:border-[#A3E635] transition duration-300"
                >
                  <FaFacebookF/>
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-[#1B1B1B] border border-white/5 rounded-3xl p-7 md:p-12 shadow-2xl">

              <div className="mb-10">
                <div className="flex items-center gap-3 text-[#A3E635] mb-5">
                  <Dumbbell size={25} />
                  <span className="uppercase tracking-[3px] font-bold text-sm">
                    Start Your Journey
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-black uppercase">
                  Send Us A <span className="text-[#A3E635]">Message.</span>
                </h2>

                <p className="text-gray-400 text-sm mt-4 leading-7">
                  Fill out the form below and our team will get
                  back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">

                {/* NAME & EMAIL */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelStyle}>
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className={inputStyle}
                      required
                    />
                  </div>
                </div>

                {/* INTEREST */}
                <div>
                  <label className={labelStyle}>
                    What Are You Interested In?
                  </label>

                  <select
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    className={`${inputStyle} appearance-none cursor-pointer`}
                  >
                    <option value="" className="bg-[#242424]">
                      Select your interest
                    </option>
                    <option value="Gym Tour" className="bg-[#242424]">
                      Gym Tour
                    </option>
                    <option value="7-Day Trial" className="bg-[#242424]">
                      7-Day Free Trial
                    </option>
                    <option value="Membership" className="bg-[#242424]">
                      Membership Plans
                    </option>
                    <option value="Personal Training" className="bg-[#242424]">
                      Personal Training
                    </option>
                    <option value="Group Classes" className="bg-[#242424]">
                      Group Fitness Classes
                    </option>
                    <option value="Other" className="bg-[#242424]">
                      Other
                    </option>
                  </select>
                </div>

                {/* PREFERRED TIME */}
                <div>
                  <label className={labelStyle}>
                    Preferred Contact Time *
                  </label>

                  <input
                    type="time"
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={handleChange}
                    className={`${inputStyle} [color-scheme:dark]`}
                    required
                  />
                  <p className="text-gray-500 text-xs mt-2">
                    Let us know the best time to contact you.
                  </p>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className={labelStyle}>
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows="5"
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#A3E635] text-black font-black uppercase tracking-wider py-5 rounded-full flex items-center justify-center gap-3 hover:bg-white transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Message
                      <Send size={19} />
                    </>
                  )}
                </button>

                <p className="text-center text-gray-500 text-xs">
                  Your information will only be used to respond to your inquiry.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LOCATION / GYM BANNER */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden min-h-[350px] flex items-center">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=85"
            alt="GymPro gym interior"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/75" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative p-8 md:p-16 max-w-3xl"
          >
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              Find Your Fitness Home
            </span>

            <h2 className="text-4xl md:text-6xl font-black uppercase mt-5 leading-tight">
              Your Next Workout
              <span className="block text-[#A3E635]">
                Starts Here.
              </span>
            </h2>

            <p className="text-gray-300 mt-6 leading-8">
              Visit GymPro and experience a fitness environment
              built around your goals.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Unit+2%2F11+Sample+St+Brookvale+NSW+2100"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#A3E635] text-black font-bold px-8 py-4 rounded-full mt-9 hover:bg-white transition duration-300"
            >
              Get Directions
              <ArrowUpRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
