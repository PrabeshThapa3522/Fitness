import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "What are the opening hours?",
    answer:
      "We are open Monday to Friday from 5:30 AM to 10:00 PM, and Saturday to Sunday from 6:00 AM to 8:00 PM.",
  },
  {
    question: "Is there a parking facility?",
    answer:
      "Yes! Parking facilities are available for our members, making your gym visits convenient and hassle-free.",
  },
  {
    question: "What is the membership contract duration?",
    answer:
      "Our standard membership contract is 6 months. Contact our team for more information about membership options.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Members can request cancellation according to our membership terms. A 20% refund of the membership fee applies under the stated cancellation policy.",
  },
  {
    question: "Do you offer a free trial period?",
    answer:
      "Absolutely! We offer a 7-day trial so you can explore our gym facilities, experience our equipment, and discover what GymPro has to offer.",
  },
];

const FAQS = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#101010] text-white py-24 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-lime-400 uppercase tracking-[5px] text-sm font-bold mb-4">
            Got Questions?
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-5">
            Frequently Asked <span className="text-lime-400">Questions</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Everything you need to know about GymPro memberships,
            facilities, and policies. Can't find your answer?
            Feel free to contact our team.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`bg-[#191919] border rounded-xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "border-lime-400/60 shadow-[0_5px_25px_rgba(163,230,53,0.06)]"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-5 p-5 md:p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-extrabold ${
                        isOpen ? "text-lime-400" : "text-gray-600"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <h3
                      className={`text-sm md:text-base font-bold transition-colors duration-300 ${
                        isOpen ? "text-lime-400" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all duration-300 ${
                      isOpen
                        ? "bg-lime-400 text-black rotate-180"
                        : "bg-white/10 text-lime-400"
                    }`}
                  >
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 md:px-6 pb-6 pl-14 md:pl-16">
                      <div className="border-l-2 border-lime-400/40 pl-4">
                        <p className="text-gray-400 text-sm leading-7">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Contact CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm mb-5">
            Still have questions? We're here to help.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-lime-400 text-black px-8 py-4 rounded-lg font-extrabold uppercase tracking-widest text-xs hover:bg-lime-300 hover:scale-105 transition-all duration-300"
          >
            Contact Us <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default FAQS;
