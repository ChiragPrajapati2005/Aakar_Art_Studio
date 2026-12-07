import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#080B12] text-gray-300 border-t border-yellow-500/20">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h2 className="font-orbitron text-2xl font-bold text-yellow-500">
              AAKAR
            </h2>

            <p className="font-orbitron text-xs tracking-[4px] text-gray-400 mt-1">
              ART STUDIO
            </p>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-xs">
              Turning imagination into timeless art. We create custom
              sculptures with creativity, passion and craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-orbitron text-sm text-yellow-500 mb-6">
              QUICK LINKS
            </h3>

            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-yellow-500 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-yellow-500 transition">About Us</Link></li>
              <li><Link to="/our-work" className="hover:text-yellow-500 transition">Our Work</Link></li>
              <li><Link to="/services" className="hover:text-yellow-500 transition">Services</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-500 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-orbitron text-sm text-yellow-500 mb-6">
              OUR SERVICES
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>Custom Sculptures</li>
              <li>Portrait Sculptures</li>
              <li>Religious Idols</li>
              <li>Metal Sculptures</li>
              <li>Fibre Sculptures</li>
              <li>Clay & Paper Mache Art</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-orbitron text-sm text-yellow-500 mb-6">
              GET IN TOUCH
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <span className="text-yellow-500">Email:</span>
                <br />
                cp920848@gmail.com
              </li>

              <li>
                <span className="text-yellow-500">Phone:</span>
                <br />
                +91 9009968099
              </li>

              <li>
                <span className="text-yellow-500">Location:</span>
                <br />
                Gwalior, India
              </li>
            </ul>

            <Link
              to="/get-quote"
              className="inline-block mt-6 px-5 py-3 border border-yellow-500 text-yellow-500 text-xs font-semibold tracking-wider hover:bg-yellow-500 hover:text-black transition"
            >
              GET A QUOTE →
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} Aakar Art Studio. All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500">
            Crafted with creativity & passion.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;