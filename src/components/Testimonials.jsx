import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Prabesh Thapa",
    feedback:
      "Best gym experience ever! The environment is motivating, the equipment is excellent, and the overall experience is amazing.",
    rating: 5,
    suburb: "Chhauni",
  },
  {
    name: "Yugesh Shrestha",
    feedback:
      "The trainers are very professional and supportive. They guide you properly and help you stay consistent with your fitness goals.",
    rating: 4,
    suburb: "Kalimati",
  },
  {
    name: "Bhabin Magar",
    feedback:
      "Clean and well-equipped gym with a great atmosphere. Everything you need for an effective workout is available here.",
    rating: 5,
    suburb: "Thamel",
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <FaStar
        key={i}
        className={`text-sm ${
          i < rating ? "text-lime-400" : "text-gray-600"
        }`}
      />
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="bg-[#101010] text-white py-24 px-5 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-lime-400 uppercase tracking-[5px] text-sm font-bold mb-4">
            Real Stories, Real Results
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-5">
            What Members <span className="text-lime-400">Say</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Don't just take our word for it. Hear from our members
            about their experiences and fitness journeys with GymPro.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative bg-[#191919] border border-white/10 rounded-2xl p-8 md:p-9 transition-all duration-500 hover:-translate-y-3 hover:border-lime-400/50 hover:shadow-[0_15px_40px_rgba(163,230,53,0.08)]"
            >

              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-7">
                <div className="w-12 h-12 rounded-xl bg-lime-400/10 flex items-center justify-center text-lime-400 text-xl group-hover:bg-lime-400 group-hover:text-black transition-all duration-500">
                  <FaQuoteLeft />
                </div>

                <span className="text-5xl font-serif text-white/10 leading-none">
                  "
                </span>
              </div>

              {/* Stars */}
              <div className="mb-5">
                <StarRating rating={t.rating} />
              </div>

              {/* Feedback */}
              <p className="text-gray-300 text-sm leading-7 min-h-28 mb-8">
                "{t.feedback}"
              </p>

              {/* Divider */}
              <div className="border-t border-white/10 mb-6" />

              {/* Member Details */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-lime-400 text-black flex items-center justify-center font-extrabold text-lg uppercase">
                  {t.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </div>

                <div>
                  <h4 className="font-bold text-white group-hover:text-lime-400 transition-colors duration-300">
                    {t.name}
                  </h4>

                  <p className="text-gray-500 text-xs mt-1 uppercase tracking-wider">
                    {t.suburb}, Kathmandu
                  </p>
                </div>

                <div className="ml-auto text-lime-400 text-xs font-bold uppercase tracking-wider">
                  Member
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-lime-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />

            </div>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm">
            Your success story could be next.
            <span className="text-lime-400 font-bold ml-1">
              Join GymPro Today!
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
