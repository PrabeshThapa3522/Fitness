import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const areas = [
  "Swyambhu, Kathmandu, Nepal",
  "Pulchowk, Lalitpur, Nepal",
  "Thimi, Bhaktpur, Nepal",
  "Banepa, Kavre, Nepal",
];

const ServiceAreas = () => {
  return (
    <section className="bg-[#101010] text-white py-24 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-lime-400 uppercase tracking-[5px] text-sm font-bold mb-4">
            Find Us Near You
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-5">
            Our Service <span className="text-lime-400">Areas</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Bringing fitness closer to you. Explore the areas we serve
            and become part of the GymPro fitness community.
          </p>
        </div>

        {/* Area Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {areas.map((area, index) => (
            <div
              key={area}
              className="group relative bg-[#191919] border border-white/10 rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:border-lime-400/60"
            >

              {/* Background Number */}
              <span className="absolute -right-2 -top-5 text-8xl font-extrabold text-white/[0.03] group-hover:text-lime-400/[0.08] transition-colors duration-500">
                0{index + 1}
              </span>

              {/* Location Icon */}
              <div className="relative w-14 h-14 rounded-xl bg-lime-400/10 text-lime-400 flex items-center justify-center text-2xl mb-8 group-hover:bg-lime-400 group-hover:text-black transition-all duration-500">
                <FaMapMarkerAlt />
              </div>

              {/* Area Name */}
              <h3 className="relative text-xl font-extrabold uppercase tracking-wide mb-5 group-hover:text-lime-400 transition-colors duration-300">
                {area}
              </h3>

              {/* Bottom Link */}
              <div className="relative flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors">
                  Service Location
                </span>

                <FaArrowRight className="text-lime-400 text-sm group-hover:translate-x-2 transition-transform duration-300" />
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-lime-400 group-hover:w-full transition-all duration-500" />

            </div>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm">
            Don't see your area?
            <span className="text-lime-400 font-bold ml-1">
              Get in touch with us!
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default ServiceAreas;
