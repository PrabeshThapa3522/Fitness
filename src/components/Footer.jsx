import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#2b2d42] text-white py-10 px-5">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between">

        {/* About Section */}
        <div className="flex-1 min-w-[250px] p-5">
          <h3 className="text-2xl font-semibold mb-3">About Us</h3>
          <p className="text-base leading-relaxed">
            PulseFit Gym Sydney your one-stop destination for fitness and wellness. Join
            us to achieve your health goals with expert guidance and state-of-the-art facilities.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1 min-w-[250px] p-5">
          <h3 className="text-2xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-gray-300 transition">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gray-300 transition">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-300 transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="flex-1 min-w-[250px] p-5">
          <h3 className="text-2xl font-semibold mb-3">Contact Us</h3>
          <p className="text-base leading-relaxed">
            Email: hello@pulsefit.com.au<br />
            Phone: +1 234 567 890<br />
            Address: Unit 2/11 Sample St, Brookvale NSW 2100
          </p>
          <div className="flex mt-4 space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-300 transition">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-300 transition">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-300 transition">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-6 text-center border-t border-gray-600 pt-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} PulseFit Gym Sydney. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
