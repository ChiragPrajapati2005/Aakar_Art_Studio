import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      number: "01",
      title: "Custom Sculptures",
      description:
        "Unique sculptures designed and created according to your ideas, requirements and imagination.",
      material: "Metal, Fibre, Clay",
    },
    {
      number: "02",
      title: "Portrait Sculptures",
      description:
        "Detailed human portrait sculptures that capture facial features and individual expressions.",
      material: "Clay, Fibre, Metal",
    },
    {
      number: "03",
      title: "Religious Idols",
      description:
        "Beautiful religious idols and statues created with artistic detailing and traditional craftsmanship.",
      material: "Clay, Fibre, Paper Mache",
    },
    {
      number: "04",
      title: "Animal Sculptures",
      description:
        "Creative animal sculptures with realistic shapes, details and artistic finishing.",
      material: "Metal, Fibre, Clay",
    },
    {
      number: "05",
      title: "Decorative Sculptures",
      description:
        "Artistic decorative pieces designed to enhance homes, offices, gardens and public spaces.",
      material: "Metal, Fibre, Clay",
    },
    {
      number: "06",
      title: "Monument Sculptures",
      description:
        "Large-scale sculptures and artistic structures for public places, institutions and special projects.",
      material: "Metal, Fibre",
    },
  ];

  const materials = [
    {
      number: "01",
      name: "Metal",
      description: "Strong and durable sculptures with detailed metal craftsmanship.",
    },
    {
      number: "02",
      name: "Fibre",
      description: "Lightweight and versatile sculptures with creative designs.",
    },
    {
      number: "03",
      name: "Clay",
      description: "Traditional sculpting material for detailed artistic creations.",
    },
    {
      number: "04",
      name: "Paper Mache",
      description: "Handcrafted artwork created using paper-based techniques.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Share Your Idea",
      description: "Tell us about your sculpture idea and requirements.",
    },
    {
      number: "02",
      title: "Discuss & Plan",
      description: "We discuss the design, material, size and estimated cost.",
    },
    {
      number: "03",
      title: "Create",
      description: "Our creative process begins to turn your idea into art.",
    },
    {
      number: "04",
      title: "Final Delivery",
      description: "Your completed sculpture is prepared for delivery.",
    },
  ];

  return (
    <main className="w-full min-w-0 overflow-hidden bg-[#080B12] text-white pt-16 sm:pt-20">

      {/* HERO SECTION */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-20 py-16 sm:py-20 md:py-24 lg:py-28 border-b border-gray-800">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[5px] mb-5 sm:mb-6">
            WHAT WE CREATE
          </p>

          <h1 className="font-orbitron text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            OUR <span className="text-yellow-500">SERVICES</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-6 sm:mt-8 leading-7 sm:leading-8">
            From custom sculptures to detailed portraits and artistic
            installations, we turn creative ideas into meaningful artwork.
          </p>

          <Link
            to="/get-quote"
            className="inline-block mt-8 sm:mt-10 bg-yellow-500 text-black px-6 sm:px-8 py-3.5 sm:py-4 font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition"
          >
            DISCUSS YOUR PROJECT →
          </Link>

        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-20 py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto">

          <div className="mb-10 sm:mb-14">

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-4">
              WHAT WE OFFER
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              OUR CREATIVE <span className="text-yellow-500">SERVICES</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-5 sm:mt-6 max-w-2xl leading-7 sm:leading-8">
              Every project is different. We create artwork based on your
              vision, preferred material and specific requirements.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">

            {services.map((service) => (
              <div
                key={service.number}
                className="group min-w-0 p-6 sm:p-7 lg:p-8 bg-[#0D111B] border border-gray-800 hover:border-yellow-500/60 transition duration-300"
              >

                <span className="font-orbitron text-2xl sm:text-3xl text-yellow-500">
                  {service.number}
                </span>

                <h3 className="font-orbitron text-lg sm:text-xl font-semibold mt-6 sm:mt-7 group-hover:text-yellow-500 transition">
                  {service.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4 sm:mt-5">
                  {service.description}
                </p>

                <div className="border-t border-gray-800 mt-6 sm:mt-7 pt-5">

                  <p className="text-xs text-gray-500 tracking-wider">
                    MATERIALS
                  </p>

                  <p className="text-yellow-500 text-sm mt-2">
                    {service.material}
                  </p>

                </div>

                <Link
                  to="/get-quote"
                  className="inline-block text-sm text-gray-300 mt-6 sm:mt-7 hover:text-yellow-500 transition"
                >
                  ENQUIRE NOW →
                </Link>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* MATERIALS SECTION */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-20 py-16 sm:py-20 md:py-24 bg-[#0D111B]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-14 md:mb-16">

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-4">
              OUR EXPERTISE
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              MATERIALS WE <span className="text-yellow-500">WORK WITH</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-5 sm:mt-6 max-w-2xl mx-auto leading-7 sm:leading-8">
              We use different materials and techniques to create
              sculptures for different purposes and environments.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

            {materials.map((material) => (
              <div
                key={material.number}
                className="p-6 sm:p-7 lg:p-8 border border-gray-800 hover:border-yellow-500/60 transition duration-300"
              >

                <span className="font-orbitron text-2xl sm:text-3xl text-yellow-500">
                  {material.number}
                </span>

                <h3 className="font-orbitron text-lg sm:text-xl mt-6 sm:mt-7">
                  {material.name}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {material.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* WORK PROCESS */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-20 py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-14 md:mb-16">

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-4">
              HOW IT WORKS
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              OUR WORK <span className="text-yellow-500">PROCESS</span>
            </h2>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 lg:gap-8">

            {steps.map((step) => (
              <div
                key={step.number}
                className="border-l-2 border-yellow-500 pl-5 sm:pl-6"
              >

                <span className="font-orbitron text-2xl sm:text-3xl text-yellow-500">
                  {step.number}
                </span>

                <h3 className="font-orbitron text-base sm:text-lg mt-5 sm:mt-6">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-3 sm:mt-4">
                  {step.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20 md:py-24 bg-[#0D111B]">
        <div className="max-w-5xl mx-auto text-center border border-yellow-500/30 p-6 sm:p-10 md:p-14 lg:p-16">

          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] mb-5 sm:mb-6">
            START YOUR CUSTOM PROJECT
          </p>

          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            HAVE A VISION?
            <br />
            <span className="text-yellow-500">
              LET'S CREATE IT.
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-6 sm:mt-7 leading-7 sm:leading-8">
            Share your requirements with us. Let's discuss your idea
            and create something unique together.
          </p>

          <Link
            to="/get-quote"
            className="inline-block mt-8 sm:mt-10 px-7 sm:px-9 py-3.5 sm:py-4 bg-yellow-500 text-black font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition"
          >
            GET A CUSTOM QUOTE →
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Services;