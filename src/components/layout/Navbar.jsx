import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Our Work", path: "/our-work" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const linkStyle = ({ isActive }) =>
    `relative text-sm tracking-wider transition-all duration-300
    ${
      isActive
        ? "text-amber-400"
        : "text-gray-300 hover:text-amber-400"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      <nav className="bg-[#080B12]/95 backdrop-blur-xl border-b border-white/10">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2 sm:gap-3"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl border border-amber-400/50 flex items-center justify-center bg-amber-400/10">

                <span className="text-amber-400 text-xl sm:text-2xl font-bold">
                  A
                </span>

              </div>

              <div>
                <h1 className="text-white text-base sm:text-lg font-bold tracking-widest font-orbitron">
                  AAKAR
                </h1>

                <p className="text-[8px] sm:text-[9px] text-amber-400 tracking-[0.35em]">
                  ART STUDIO
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-9">

              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={linkStyle}
                >
                  {link.name}
                </NavLink>
              ))}

            </div>

            {/* DESKTOP CTA */}
            <div className="hidden lg:block">

              <Link
                to="/get-quote"
                className="group inline-flex items-center gap-2 px-5 xl:px-6 py-3 rounded-lg bg-amber-400 text-black text-xs font-bold tracking-widest transition-all duration-300 hover:bg-amber-300 hover:shadow-[0_0_25px_rgba(251,191,36,0.3)]"
              >
                GET A QUOTE

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-amber-400 text-3xl focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? "×" : "☰"}
            </button>

          </div>

        </div>

        {/* MOBILE NAVIGATION */}
        <div
          id="mobile-navigation"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen
              ? "max-h-[450px] opacity-100"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >

          <div className="px-5 sm:px-6 pb-6 pt-4 flex flex-col gap-5 border-t border-white/10">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/get-quote"
              onClick={closeMenu}
              className="text-center bg-amber-400 text-black py-3 rounded-lg text-xs font-bold tracking-widest hover:bg-amber-300 transition-all"
            >
              GET A QUOTE
            </Link>

          </div>

        </div>

      </nav>

    </header>
  );
}

export default Navbar;