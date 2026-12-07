import { Link } from "react-router-dom";

function Home() {
  const materials = [
    {
      number: "01",
      title: "Metal Work",
      description:
        "Strong and detailed metal sculptures crafted with precision.",
    },
    {
      number: "02",
      title: "Fibre Work",
      description: "Creative and durable fibre sculptures for every space.",
    },
    {
      number: "03",
      title: "Clay Work",
      description: "Traditional clay art shaped with creativity and passion.",
    },
    {
      number: "04",
      title: "Paper Mache",
      description: "Beautiful handmade artwork with unique detailing.",
    },
  ];

  const services = [
    "Custom Sculptures",
    "Portrait Sculptures",
    "Religious Idols",
    "Animal Sculptures",
    "Decorative Sculptures",
    "Monument Sculptures",
  ];

  const process = [
    {
      number: "01",
      title: "Discussion",
      description: "We understand your idea, design and requirements.",
    },
    {
      number: "02",
      title: "Design",
      description: "We plan the sculpture according to your vision.",
    },
    {
      number: "03",
      title: "Creation",
      description: "Our artists bring your idea to life.",
    },
    {
      number: "04",
      title: "Delivery",
      description: "Your finished artwork is ready for delivery.",
    },
  ];

  return (
    <main className="bg-[#080B12] text-white w-full min-w-0 overflow-hidden pt-16 sm:pt-20">
      {/* HERO SECTION */}
      <section className="min-h-[80vh] flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="text-center lg:text-left min-w-0">
            <p className="text-yellow-500 tracking-[3px] sm:tracking-[5px] text-xs sm:text-sm mb-5">
              WELCOME TO AAKAR ART STUDIO
            </p>

            <h1 className="font-orbitron text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              ART THAT
              <br />
              <span className="text-yellow-500">TAKES SHAPE.</span>
            </h1>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 mt-6 sm:mt-8 max-w-xl mx-auto lg:mx-0">
              We transform imagination into extraordinary sculptures. From
              traditional craftsmanship to modern artistic designs, every
              creation tells a unique story.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-8 sm:mt-10">
              <Link
                to="/our-work"
                className="w-full sm:w-auto text-center bg-yellow-500 text-black px-6 sm:px-8 py-3 sm:py-4 font-semibold text-xs sm:text-sm tracking-wider hover:bg-yellow-400 transition"
              >
                EXPLORE OUR WORK →
              </Link>

              <Link
                to="/get-quote"
                className="w-full sm:w-auto text-center border border-yellow-500 text-yellow-500 px-6 sm:px-8 py-3 sm:py-4 font-semibold text-xs sm:text-sm tracking-wider hover:bg-yellow-500 hover:text-black transition"
              >
                GET A QUOTE
              </Link>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="w-full h-[450px] bg-[#0D111B] border border-yellow-500/20 overflow-hidden flex items-center justify-center p-2">
            <a
              href="/PetiWaleGanesh.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full flex items-center justify-center cursor-pointer"
              title="Click to view full image"
            >
              <img
                src="/PetiWaleGanesh.jpeg"
                alt="Ganesh Ji"
                className="max-w-full max-h-full w-auto h-auto object-contain"
              />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0D111B]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center md:text-left">
            <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
              WHO WE ARE
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight">
              CREATIVITY
              <br />
              MEETS <span className="text-yellow-500">CRAFTSMANSHIP</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-6 sm:mt-8">
              Aakar Art Studio is dedicated to creating unique sculptures and
              artistic pieces. We work with different materials and techniques
              to turn ideas into meaningful artwork.
            </p>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-4">
              Every sculpture is made with attention to detail, creativity and a
              passion for art.
            </p>

            <Link
              to="/about"
              className="inline-block mt-7 sm:mt-8 text-yellow-500 border-b border-yellow-500 pb-2 hover:text-white transition"
            >
              MORE ABOUT US →
            </Link>
          </div>

           <div className="h-[250px] sm:h-[300px] border border-gray-800 bg-[#080B12] overflow-hidden flex items-center justify-center p-2">
              <a
                href="/story.png"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-full flex items-center justify-center cursor-pointer"
                title="Click to view full image"
              >
                <img
                  src="/story.png"
                  alt="Project 1"
                  className="max-w-full max-h-full object-contain"
                />
              </a>
            </div>

        </div>
      </section>

      {/* MATERIALS SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
              WHAT WE CREATE WITH
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
              OUR <span className="text-yellow-500">MATERIALS</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-5 max-w-2xl mx-auto">
              We work with different materials to create sculptures that match
              your imagination.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {materials.map((material) => (
              <div
                key={material.number}
                className="group border border-gray-800 bg-[#0D111B] p-6 sm:p-8 hover:border-yellow-500/60 transition duration-300"
              >
                <span className="text-yellow-500 font-orbitron text-sm">
                  {material.number}
                </span>

                <h3 className="font-orbitron text-base sm:text-lg font-semibold mt-5 sm:mt-6 group-hover:text-yellow-500 transition">
                  {material.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {material.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0D111B]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-5 mb-10 sm:mb-12">
            <div>
              <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
                OUR CREATIONS
              </p>

              <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
                FEATURED <span className="text-yellow-500">WORK</span>
              </h2>
            </div>

            <Link
              to="/our-work"
              className="text-yellow-500 border-b border-yellow-500 pb-2 w-fit text-sm"
            >
              VIEW ALL WORK →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* IMAGE 1 */}
            <div className="h-[250px] sm:h-[300px] border border-gray-800 bg-[#080B12] overflow-hidden flex items-center justify-center p-2">
              <a
                href="/pagdi wale.jpeg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-full flex items-center justify-center cursor-pointer"
                title="Click to view full image"
              >
                <img
                  src="/pagdi wale.jpeg"
                  alt="Project 1"
                  className="max-w-full max-h-full object-contain"
                />
              </a>
            </div>

            {/* IMAGE 2 */}
            <div className="h-[250px] sm:h-[300px] border border-gray-800 bg-[#080B12] overflow-hidden flex items-center justify-center p-2">
              <a
                href="/Nehruji.jpeg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-full flex items-center justify-center cursor-pointer"
                title="Click to view full image"
              >
                <img
                  src="/Nehruji.jpeg"
                  alt="Project 2"
                  className="max-w-full max-h-full object-contain"
                />
              </a>
            </div>

            {/* IMAGE 3 */}
            <div className="h-[250px] sm:h-[300px] border border-gray-800 bg-[#080B12] overflow-hidden flex items-center justify-center p-2">
              <a
                href="/Jesus.jpeg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-full flex items-center justify-center cursor-pointer"
                title="Click to view full image"
              >
                <img
                  src="/Jesus.jpeg"
                  alt="Project 3"
                  className="max-w-full max-h-full object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
              WHAT WE OFFER
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
              OUR <span className="text-yellow-500">SERVICES</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {services.map((service, index) => (
              <div
                key={service}
                className="border border-gray-800 p-5 sm:p-7 bg-[#0D111B] flex items-center gap-4 sm:gap-5 hover:border-yellow-500/60 transition"
              >
                <span className="font-orbitron text-yellow-500 text-sm shrink-0">
                  0{index + 1}
                </span>

                <h3 className="font-semibold text-sm sm:text-base">
                  {service}
                </h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <Link
              to="/services"
              className="inline-block border border-yellow-500 text-yellow-500 px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm hover:bg-yellow-500 hover:text-black transition"
            >
              EXPLORE ALL SERVICES →
            </Link>
          </div>
        </div>
      </section>

      {/* WORK PROCESS SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0D111B]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
              HOW WE WORK
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
              OUR <span className="text-yellow-500">PROCESS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step) => (
              <div
                key={step.number}
                className="border-l-2 border-yellow-500 pl-6"
              >
                <span className="font-orbitron text-3xl text-yellow-500">
                  {step.number}
                </span>

                <h3 className="font-orbitron text-base sm:text-lg mt-5">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
            THE AAKAR DIFFERENCE
          </p>

          <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
            WHY CHOOSE <span className="text-yellow-500">US?</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mt-10 sm:mt-16">
            {[
              [
                "Creative Designs",
                "Unique ideas shaped into meaningful artwork.",
              ],
              [
                "Custom Made",
                "Every sculpture is created according to your needs.",
              ],
              [
                "Attention to Detail",
                "We focus on quality and fine detailing.",
              ],
              [
                "Multiple Materials",
                "Expertise across different sculpture materials.",
              ],
              [
                "Dedicated Craftsmanship",
                "Every project receives careful attention.",
              ],
              ["Customer Focus", "Your vision guides our creative process."],
            ].map(([title, description]) => (
              <div
                key={title}
                className="p-6 sm:p-8 border border-gray-800 hover:border-yellow-500/50 transition"
              >
                <h3 className="font-orbitron text-base sm:text-lg text-yellow-500">
                  {title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 bg-[#0D111B]">
        <div className="max-w-5xl mx-auto text-center border border-yellow-500/30 p-6 sm:p-10 md:p-16">
          <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-6">
            HAVE AN IDEA?
          </p>

          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            LET'S CREATE
            <br />
            <span className="text-yellow-500">SOMETHING UNIQUE.</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-6 leading-7 max-w-xl mx-auto">
            Have a sculpture idea in mind? Let's discuss your requirements and
            turn your vision into reality.
          </p>

          <Link
            to="/get-quote"
            className="inline-block mt-8 sm:mt-10 bg-yellow-500 text-black px-7 sm:px-10 py-3 sm:py-4 font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition"
          >
            START YOUR PROJECT →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
