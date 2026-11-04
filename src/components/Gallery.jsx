import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const featuredImages = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
    title: "Premium Gym",
    category: "OUR FACILITY",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900",
    title: "Strength Training",
    category: "BUILD YOUR POWER",
  },
  {
    src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=900",
    title: "Cardio Zone",
    category: "PUSH YOUR LIMITS",
  },
  {
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
    title: "Fitness Classes",
    category: "TRAIN TOGETHER",
  },
];

const sliderImages = [
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900",
    title: "Personal Training",
  },
  {
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=900",
    title: "Strength & Conditioning",
  },
  {
    src: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=900",
    title: "Weight Training",
  },
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900",
    title: "Modern Fitness",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=900",
    title: "Workout Zone",
  },
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=900",
    title: "Gym Lifestyle",
  },
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#101010] py-24 text-white"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 text-sm font-bold tracking-[0.35em] text-lime-400">
            INSIDE GYMPRO FITNESS
          </p>

          <h2 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            Experience Our{" "}
            <span className="text-lime-400">World</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Explore our premium facilities, powerful equipment,
            and inspiring environment designed to help you
            become your strongest self.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-blue-500" />
        </motion.div>

        {/* Fixed Four Featured Images */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredImages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 60,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-[#1A2430] shadow-xl"
            >
              <motion.img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.7 }}
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-black/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

              {/* Blue Hover Glow */}
              <div className="absolute inset-0 bg-blue-500/0 transition duration-500 group-hover:bg-blue-500/10" />

              {/* Image Information */}
              <div className="absolute bottom-0 left-0 z-10 p-6">
                <motion.p
                  className="mb-2 text-xs font-bold tracking-[0.2em] text-lime-400"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {item.category}
                </motion.p>

                <h3 className="text-xl font-bold transition duration-300 group-hover:text-blue-300">
                  {item.title}
                </h3>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 rounded-2xl border border-blue-400/0 transition duration-500 group-hover:border-blue-400/60" />
            </motion.div>
          ))}
        </div>

        {/* Automatic Image Slider */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <p className="mb-2 text-sm font-semibold tracking-widest text-lime-400">
                MORE TO EXPLORE
              </p>

              <h3 className="text-3xl font-bold">
                The GYMPRO <span className="text-lime-400">Experience</span>
              </h3>
            </div>

            <p className="text-sm text-gray-400">
              Discover more. Train harder.
            </p>
          </div>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            speed={1000}
            navigation={true}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pulse-gallery-swiper"
          >
            {sliderImages.map((item, index) => (
              <SwiperSlide key={item.title}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-80 overflow-hidden rounded-2xl border border-white/10 bg-[#1A2430]"
                >
                  <motion.img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 p-6">
                    <span className="text-sm font-bold text-lime-400">
                      0{index + 1}
                    </span>

                    <h4 className="mt-2 text-xl font-bold">
                      {item.title}
                    </h4>
                  </div>

                  <div className="absolute inset-0 rounded-2xl border border-blue-400/0 transition duration-500 group-hover:border-blue-400/60" />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

      </div>
    </section>
  );
};

export default Gallery;

