import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#101010] text-white border-t border-white/10">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-3xl font-extrabold uppercase tracking-wider">
                GYM<span className="text-lime-400">PRO</span><br></br>
                 FIT<span className="text-lime-400">NESS.</span>
              </h2>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mb-7">
              Your ultimate destination for fitness and wellness.
              Transform your body, challenge your limits, and become
              the strongest version of yourself with GymPro .
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: <FaFacebookF />, link: "https://facebook.com" },
                { icon: <FaInstagram />, link: "https://instagram.com" },
                { icon: <FaTwitter />, link: "https://twitter.com" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:bg-lime-400 hover:text-black hover:border-lime-400 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-extrabold uppercase tracking-wider mb-7">
              Quick <span className="text-lime-400">Links</span>
            </h3>

            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Membership", path: "/membership" },
                { name: "Contact", path: "/contact" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="text-gray-400 text-sm hover:text-lime-400 hover:translate-x-2 inline-block transition-all duration-300"
                  >
                    <span className="text-lime-400 mr-2">→</span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-extrabold uppercase tracking-wider mb-7">
              Opening <span className="text-lime-400">Hours</span>
            </h3>

            <ul className="space-y-5 text-sm">
              <li>
                <p className="text-white font-semibold mb-1">
                  Monday - Friday
                </p>
                <p className="text-gray-400">5:30 AM - 10:00 PM</p>
              </li>

              <li>
                <p className="text-white font-semibold mb-1">
                  Saturday - Sunday
                </p>
                <p className="text-gray-400">6:00 AM - 8:00 PM</p>
              </li>
            </ul>

            <div className="mt-6 inline-flex items-center gap-2 text-lime-400 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
              Fitness Starts Here
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-extrabold uppercase tracking-wider mb-7">
              Get In <span className="text-lime-400">Touch</span>
            </h3>

            <ul className="space-y-5 text-sm">

              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-lime-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400 leading-6">
                  Swyambhu, Kathmandu, Nepal
                </span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-lime-400 flex-shrink-0" />
                <a
                  href="tel:+977-9860157528"
                  className="text-gray-400 hover:text-lime-400 transition"
                >
                  +977-9860157528
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope className="text-lime-400 flex-shrink-0" />
                <a
                  href="mailto:hello@pulsefit.com.au"
                  className="text-gray-400 hover:text-lime-400 transition break-all"
                >
                  hello@gyppro.com.np
                </a>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-lime-400 font-bold">GymPro</span>.
            All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-xs text-gray-500">
            <Link to="/privacy-policy" className="hover:text-lime-400 transition">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-lime-400 transition">
              Terms & Conditions
            </Link>
          </div>

          {/* Back to Top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-10 h-10 rounded-lg bg-lime-400 text-black flex items-center justify-center hover:bg-lime-300 hover:-translate-y-1 transition-all duration-300"
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
