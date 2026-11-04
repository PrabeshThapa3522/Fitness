import { FaDumbbell, FaGift, FaClipboardCheck } from "react-icons/fa";

const steps = [
  {
    number: "01",
    title: "Take a Tour",
    description:
      "Explore our fitness facilities, discover premium equipment, and experience the GymPro environment before getting started.",
    icon: <FaDumbbell />,
  },
  {
    number: "02",
    title: "Start Your Trial",
    description:
      "Experience GymPro with a 7-day free trial. Explore workout programs, trainer sessions, and personalized nutrition guidance.",
    icon: <FaGift />,
  },
  {
    number: "03",
    title: "Get Your Plan",
    description:
      "Receive a personalized fitness program designed around your goals, fitness level, preferences, and lifestyle.",
    icon: <FaClipboardCheck />,
  },
];

const Process = () => {
  return (
    <section className="bg-[#101010] text-white py-24 px-5 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-lime-400 text-sm font-bold uppercase tracking-[5px] mb-4">
            Your Journey Starts Here
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-5">
            How It <span className="text-lime-400">Works</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Getting started with GymPro is simple. Follow three easy steps
            and take the first move toward a healthier, stronger you.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative bg-[#191919] border border-white/10 rounded-2xl p-8 md:p-10 transition-all duration-500 hover:-translate-y-3 hover:border-lime-400/60"
            >
              {/* Number */}
              <div className="flex items-center justify-between mb-10">
                <span className="text-5xl font-extrabold text-white/10 group-hover:text-lime-400/30 transition-colors duration-500">
                  {step.number}
                </span>

                <div className="w-14 h-14 rounded-xl bg-lime-400/10 text-lime-400 flex items-center justify-center text-2xl group-hover:bg-lime-400 group-hover:text-black transition-all duration-500">
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-extrabold uppercase tracking-wide mb-4 group-hover:text-lime-400 transition-colors duration-300">
                {step.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7">
                {step.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-8 w-12 h-1 bg-lime-400 rounded-full group-hover:w-full transition-all duration-500" />

              {/* Step Indicator */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-lime-400 rounded-tl-2xl group-hover:h-full transition-all duration-500" />
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm mb-5">
            Ready to transform your lifestyle?
          </p>

          <button className="bg-lime-400 text-black px-9 py-4 rounded-lg font-extrabold uppercase tracking-widest text-sm hover:bg-lime-300 hover:scale-105 transition-all duration-300">
            Get Started <span className="ml-2">→</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Process;
