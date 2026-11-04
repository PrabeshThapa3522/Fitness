import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  CalendarDays,
  Search,
  Dumbbell,
  HeartPulse,
  Apple,
  Brain,
  Activity,
  Mail,
} from "lucide-react";

const categories = [
  "All",
  "Fitness",
  "Nutrition",
  "Wellness",
  "Training",
];

const blogs = [
  {
    id: 1,
    category: "Fitness",
    title: "10 Essential Exercises to Build a Stronger Body",
    description:
      "Discover the fundamental exercises that can transform your strength, improve your performance, and help you build a stronger foundation.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=85",
    date: "October 28, 2026",
    readTime: "6 min read",
    author: "Prabesh Thapa",
  },
  {
    id: 2,
    category: "Nutrition",
    title: "Fuel Your Workout: The Ultimate Nutrition Guide",
    description:
      "Learn how the right nutrition choices can improve your energy, support muscle recovery, and help you achieve your fitness goals.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000&q=85",
    date: "October 22, 2026",
    readTime: "8 min read",
    author: "Yugesh Sherestha",
  },
  {
    id: 3,
    category: "Wellness",
    title: "Why Recovery Is Just As Important As Training",
    description:
      "Understand the importance of rest, sleep, and recovery in maintaining a healthy body and achieving long-term fitness progress.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&q=85",
    date: "October 18, 2026",
    readTime: "5 min read",
    author: "Bhabin Magar",
  },
  {
    id: 4,
    category: "Training",
    title: "HIIT vs Strength Training: Which Is Right for You?",
    description:
      "Explore the differences between two popular workout styles and discover which approach best matches your fitness objectives.",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1000&q=85",
    date: "October 12, 2026",
    readTime: "7 min read",
    author: "Shiva Khatri",
  },
  {
    id: 5,
    category: "Nutrition",
    title: "5 Healthy Eating Habits for a Better Lifestyle",
    description:
      "Small nutritional changes can make a big difference. Discover practical habits that support your overall health and wellness.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&q=85",
    date: "October 08, 2026",
    readTime: "4 min read",
    author: "Prabin Nepali",
  },
  {
    id: 6,
    category: "Fitness",
    title: "How to Stay Consistent With Your Fitness Journey",
    description:
      "Motivation comes and goes, but consistency creates results. Here are practical strategies to help you maintain your workout routine.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000&q=85",
    date: "October 02, 2026",
    readTime: "6 min read",
    author: "Amrit Neupane",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const featuredBlog = {
  category: "Fitness",
  title: "The Science of Getting Stronger: Build a Fitness Routine That Lasts",
  description:
    "Fitness isn't about quick fixes or overnight transformations. Discover how smart training, proper recovery, and consistency can help you achieve sustainable results.",
  image:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=90",
  date: "November 01, 2026",
  readTime: "9 min read",
  author: "GymPro Team",
};

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;

    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="bg-[#101010] text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-[520px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1800&q=85"
            alt="Fitness training"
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
            GymPro Journal
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-[0.95] mt-7">
            Knowledge.
            <span className="block text-[#A3E635]">Motivation.</span>
            Results.
          </h1>

          <p className="text-gray-300 max-w-xl mt-7 leading-8 text-base md:text-lg">
            Explore expert fitness advice, nutrition tips, training
            guides, and wellness insights to help you become stronger
            every day.
          </p>

          <a
            href="#latest-blogs"
            className="inline-flex items-center gap-3 bg-[#A3E635] text-black px-8 py-4 rounded-full font-bold mt-9 hover:bg-white transition duration-300"
          >
            Explore Articles
            <ArrowRight size={20} />
          </a>
        </motion.div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-8 h-[2px] bg-[#A3E635]" />
            <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
              Editor's Pick
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5"
          >
            <div className="relative min-h-[350px] lg:min-h-[520px] overflow-hidden">
              <img
                src={featuredBlog.image}
                alt={featuredBlog.title}
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute top-7 left-7 bg-[#A3E635] text-black px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider">
                Featured Article
              </span>
            </div>

            <div className="p-8 md:p-12 lg:p-14 flex flex-col justify-center">
              <span className="text-[#A3E635] text-sm font-bold uppercase tracking-[3px]">
                {featuredBlog.category}
              </span>

              <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mt-6">
                {featuredBlog.title}
              </h2>

              <p className="text-gray-400 leading-8 mt-6">
                {featuredBlog.description}
              </p>

              <div className="flex flex-wrap gap-5 text-gray-500 text-sm mt-8">
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-[#A3E635]" />
                  {featuredBlog.date}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={16} className="text-[#A3E635]" />
                  {featuredBlog.readTime}
                </span>
              </div>

              <a
                href="#latest-blogs"
                className="inline-flex items-center gap-3 mt-10 font-bold text-[#A3E635] hover:text-white transition w-fit"
              >
                Read Featured Article
                <ArrowUpRight size={21} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES AND BLOGS */}
      <section id="latest-blogs" className="py-20 px-6 bg-[#151515]">
        <div className="max-w-7xl mx-auto">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between md:items-end gap-8 mb-14"
          >
            <div>
              <span className="text-[#A3E635] uppercase tracking-[3px] font-bold text-sm">
                Stay Inspired
              </span>

              <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
                Latest <span className="text-[#A3E635]">Articles.</span>
              </h2>
            </div>

            <p className="text-gray-400 max-w-md leading-7">
              Stay informed with practical advice and insights
              from the world of fitness, nutrition, and wellness.
            </p>
          </motion.div>

          {/* SEARCH */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fitness articles..."
                className="w-full bg-[#202020] border border-white/10 rounded-full pl-14 pr-6 py-4 text-white outline-none focus:border-[#A3E635] transition"
              />
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-bold transition duration-300 ${
                  activeCategory === category
                    ? "bg-[#A3E635] text-black"
                    : "bg-[#242424] text-gray-400 hover:bg-white hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* BLOG GRID */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredBlogs.map((blog) => (
                <motion.article
                  layout
                  key={blog.id}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="group bg-[#1C1C1C] rounded-2xl overflow-hidden border border-white/5 hover:border-[#A3E635]/40 transition duration-500"
                >
                  <div className="relative h-[250px] overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <span className="absolute top-5 left-5 bg-[#A3E635] text-black px-4 py-2 rounded-full text-xs font-bold uppercase">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center gap-4 text-gray-500 text-xs mb-5">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={14} />
                        {blog.date}
                      </span>

                      <span className="flex items-center gap-2">
                        <Clock size={14} />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold leading-snug group-hover:text-[#A3E635] transition duration-300">
                      {blog.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-7 mt-4">
                      {blog.description}
                    </p>

                    <div className="flex justify-between items-center border-t border-white/10 mt-7 pt-6">
                      <span className="text-gray-400 text-xs">
                        By {blog.author}
                      </span>

                      <a
                        href="#contact"
                        aria-label={`Read ${blog.title}`}
                        className="text-[#A3E635] hover:text-white transition"
                      >
                        <ArrowUpRight size={23} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold">No articles found.</h3>
              <p className="text-gray-400 mt-3">
                Try another search term or category.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-6 text-[#A3E635] font-bold hover:text-white transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FITNESS TOPICS */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[#A3E635] uppercase tracking-[3px] font-bold text-sm">
              Learn Something New
            </span>

            <h2 className="text-4xl md:text-6xl font-black uppercase mt-4">
              Explore <span className="text-[#A3E635]">Topics.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { name: "Fitness", icon: Dumbbell },
              { name: "Nutrition", icon: Apple },
              { name: "Wellness", icon: HeartPulse },
              { name: "Training", icon: Activity },
            ].map((topic, index) => {
              const Icon = topic.icon;

              return (
                <motion.button
                  key={topic.name}
                  whileHover={{ y: -8 }}
                  onClick={() => {
                    setActiveCategory(topic.name);
                    document.getElementById("latest-blogs")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="bg-[#1B1B1B] border border-white/5 rounded-2xl p-7 md:p-10 text-center hover:border-[#A3E635]/50 transition"
                >
                  <Icon
                    size={36}
                    className="text-[#A3E635] mx-auto mb-5"
                  />
                  <h3 className="font-bold text-lg">{topic.name}</h3>
                  <p className="text-gray-500 text-xs mt-2">
                    Explore Articles
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="contact" className="relative py-28 px-6">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1800&q=85"
            alt="Gym workout"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/85" />
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-full bg-[#A3E635] text-black flex items-center justify-center mx-auto mb-7">
            <Mail size={30} />
          </div>

          <span className="text-[#A3E635] uppercase tracking-[3px] text-sm font-bold">
            Stay In The Loop
          </span>

          <h2 className="text-4xl md:text-6xl font-black uppercase mt-5">
            Your Daily Dose Of
            <span className="block text-[#A3E635]">Motivation.</span>
          </h2>

          <p className="text-gray-300 leading-8 mt-6">
            Get fitness inspiration, workout tips, and wellness insights
            delivered straight to your inbox.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks for your interest! Newsletter subscription is not connected yet.");
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mt-10"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="flex-1 min-w-0 bg-white/10 border border-white/20 rounded-full px-7 py-4 text-white placeholder:text-gray-400 outline-none focus:border-[#A3E635]"
            />

            <button
              type="submit"
              className="bg-[#A3E635] text-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white transition"
            >
              Subscribe <ArrowRight size={19} />
            </button>
          </form>

          <p className="text-gray-500 text-xs mt-5">
            No spam. Just useful fitness content.
          </p>
        </motion.div>
      </section>

    </main>
  );
};

export default Blog;
