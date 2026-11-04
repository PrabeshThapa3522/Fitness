const memberships = [
  {
    name: "STARTER",
    price: "2000",
    description: "Perfect for getting started on your fitness journey.",
    features: [
      "Full gym access",
      "1 personal training session",
      "Locker room access",
      "Basic fitness assessment",
    ],
  },
  {
    name: "PLUS",
    price: "4000",
    description: "Take your training to the next level.",
    popular: true,
    features: [
      "Everything in Starter",
      "3 personal training sessions",
      "Unlimited group classes",
      "Advanced fitness assessment",
      "Priority equipment access",
    ],
  },
  {
    name: "ELITE",
    price: "7000",
    description: "The ultimate experience for serious fitness goals.",
    features: [
      "Everything in Plus",
      "Unlimited personal training",
      "Personalized diet plan",
      "Priority trainer support",
      "Exclusive member benefits",
    ],
  },
];

const Memberships = () => {
  return (
    <section className="bg-[#101010] text-white py-24 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-lime-400 uppercase tracking-[5px] text-sm font-bold mb-4">
            Invest In Yourself
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-5">
            Choose Your <span className="text-lime-400">Plan</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Find the perfect membership to match your fitness goals.
            Start today and become the strongest version of yourself.
          </p>
        </div>

        {/* Membership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">

          {memberships.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col p-8 md:p-9 rounded-2xl border transition-all duration-500 hover:-translate-y-3 ${
                plan.popular
                  ? "bg-lime-400 text-black border-lime-400 shadow-[0_0_35px_rgba(163,230,53,0.15)] lg:scale-105 z-10"
                  : "bg-[#191919] border-white/10 hover:border-lime-400/60"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-lime-400 text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full whitespace-nowrap">
                  Most Popular
                </span>
              )}

              {/* Plan Name */}
              <div className="mb-7">
                <p
                  className={`text-sm font-bold tracking-[3px] mb-3 ${
                    plan.popular ? "text-black/60" : "text-lime-400"
                  }`}
                >
                  MEMBERSHIP
                </p>

                <h3 className="text-3xl font-extrabold uppercase tracking-wide">
                  {plan.name}
                </h3>

                <p
                  className={`text-sm mt-3 leading-relaxed ${
                    plan.popular ? "text-black/70" : "text-gray-400"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1 mb-8">
                <span className="text-2xl font-bold">Rs</span>
                <span className="text-6xl font-extrabold tracking-tight">
                  {plan.price}
                </span>
                <span
                  className={`text-sm mb-2 ${
                    plan.popular ? "text-black/70" : "text-gray-400"
                  }`}
                >
                  / month
                </span>
              </div>

              <div
                className={`border-t mb-7 ${
                  plan.popular ? "border-black/20" : "border-white/10"
                }`}
              />

              {/* Features */}
              <ul className="space-y-5 mb-10 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                        plan.popular
                          ? "bg-black text-lime-400"
                          : "bg-lime-400/15 text-lime-400"
                      }`}
                    >
                      ✓
                    </span>

                    <span
                      className={`text-sm ${
                        plan.popular ? "text-black/80" : "text-gray-300"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Join Button */}
              <button
                className={`w-full py-4 rounded-lg font-extrabold uppercase tracking-widest text-sm transition-all duration-300 ${
                  plan.popular
                    ? "bg-black text-lime-400 hover:bg-gray-900"
                    : "bg-lime-400 text-black hover:bg-lime-300"
                }`}
              >
                Join Now
                <span className="ml-2">→</span>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <p className="text-center text-gray-500 text-xs md:text-sm mt-14">
          No excuses. No limits. Just results.{" "}
          <span className="text-lime-400 font-semibold">
            Your fitness journey starts here.
          </span>
        </p>

      </div>
    </section>
  );
};

export default Memberships;
