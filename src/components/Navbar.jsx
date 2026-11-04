import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About Us", to: "/about" },
    { name: "Classes", to: "/classes" },
    { name: "Blog", to: "/blog" },
    { name: "Contact Us", to: "/contact" },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors duration-300
    after:absolute after:left-0 after:-bottom-2 after:h-[2px]
    after:bg-lime-400 after:transition-all after:duration-300
    ${
      isActive
        ? "text-lime-400 after:w-full"
        : "text-gray-300 hover:text-lime-400 after:w-0 hover:after:w-full"
    }`;

  const closeMenu = () => setMenuOpen(false);

  const joinButtonClass =
    "inline-block bg-lime-400 text-black px-8 py-3 rounded-lg text-sm font-extrabold tracking-wider hover:bg-lime-300 transition-all duration-300";

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="absolute top-0 left-0 w-full z-50"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-6 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex flex-col leading-none"
        >
          <span className="text-3xl font-black tracking-wider text-white">
            GYM<span className="text-lime-400">PRO</span>
          </span>

          <span className="text-[10px] tracking-[0.4em] text-lime-400 font-bold mt-1">
            FITNESS CENTER
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}

          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px rgba(163,230,53,0.35)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/membership" className={joinButtonClass}>
              JOIN NOW
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl hover:text-lime-400 transition-colors duration-300"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#101010]/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col items-center gap-6 py-8">

              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `text-sm font-semibold transition-colors duration-300 ${
                      isActive
                        ? "text-lime-400"
                        : "text-gray-300 hover:text-lime-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <Link
                to="/membership"
                onClick={closeMenu}
                className={joinButtonClass}
              >
                JOIN NOW
              </Link>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
