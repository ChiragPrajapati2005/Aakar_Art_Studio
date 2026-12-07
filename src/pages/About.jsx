import { Link } from "react-router-dom";

function About() {
  const values = [
    {
      number: "01",
      title: "Creativity",
      description:
        "We believe every idea has the potential to become a unique piece of art.",
    },
    {
      number: "02",
      title: "Craftsmanship",
      description:
        "We focus on fine detailing, artistic skills and quality in every creation.",
    },
    {
      number: "03",
      title: "Innovation",
      description:
        "We explore different materials and techniques to create extraordinary sculptures.",
    },
  ];

  const expertise = [
    "Metal Sculptures",
    "Fibre Sculptures",
    "Clay Sculptures",
    "Paper Mache Art",
    "Portrait Sculptures",
    "Custom Artwork",
  ];

  return (
    <main className="bg-[#080B12] text-white w-full min-w-0 overflow-hidden pt-16 sm:pt-20">

      {/* HERO SECTION */}
      <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-gray-800">

        <div className="max-w-7xl mx-auto text-center">

          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[5px] mb-5 sm:mb-6">
            GET TO KNOW US
          </p>

          <h1 className="font-orbitron text-3xl sm:text-5xl md:text-6xl font-bold">
            ABOUT <span className="text-yellow-500">AAKAR</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-6 sm:mt-8 leading-7 sm:leading-8">
            Every sculpture begins with an idea. At Aakar Art Studio,
            we transform those ideas into meaningful works of art through
            creativity, dedication and craftsmanship.
          </p>

        </div>
      </section>


      {/* OUR STORY */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* STORY IMAGE */}
          <div className="w-full h-[280px] sm:h-[350px] lg:h-[420px] rounded-lg bg-[#0D111B] border border-yellow-500/20 overflow-hidden">

            <img
              src="/Story2.png"
              alt="Aakar Art Studio Artist"
              className="w-full h-full object-obtain scale-100"
            />

          </div>

          <div className="text-center md:text-left">

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[4px] mb-5">
              OUR STORY
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight">
              WHERE IDEAS
              <br />
              BECOME <span className="text-yellow-500">ART</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-6 sm:mt-8">
              Aakar Art Studio is a creative sculpture studio focused
              on transforming imagination into artistic creations.
              We work with different materials to bring unique ideas
              to life.
            </p>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-4 sm:mt-5">
              From detailed portraits to decorative and custom sculptures,
              our focus is to create artwork that reflects creativity,
              individuality and attention to detail.
            </p>

          </div>
        </div>
      </section>


      {/* GANESH JI SECTION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 bg-[#080B12]">

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-center">

          <div className="w-full h-[300px] sm:h-[400px] lg:h-[450px] bg-white border rounded-lg border-yellow-500/20 overflow-hidden flex items-center justify-center">

            <img
              src="/Balganeshji.png"
              alt="Lord Ganesha Sculpture"
              className="w-full h-full object-contain scale-55"
            />

          </div>

          <div className="text-center md:text-left">

            <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
              DIVINE ART
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-4xl text-white mb-6">
              Lord Ganesha <span className="text-yellow-500">Sculptures</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8">
              We create beautiful Lord Ganesha sculptures with devotion,
              creativity and attention to every detail. Each sculpture
              reflects our dedication to traditional art and craftsmanship.
            </p>

          </div>

        </div>
      </section>


      {/* MATA JI SECTION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 bg-[#0D111B]">

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-center">

          <div className="md:order-2 w-full h-[300px] sm:h-[400px] lg:h-[450px] rounded-lg bg-white border border-yellow-500/20 overflow-hidden flex items-center justify-center">

            <img
              src="/Mataji.png"
              alt="Mata Ji Sculpture"
              className="w-full h-full object-contain scale-68"
            />

          </div>

          <div className="md:order-1 text-center md:text-left">

            <p className="text-yellow-500 tracking-[4px] text-xs sm:text-sm mb-4">
              DIVINE CRAFTSMANSHIP
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-4xl text-white mb-6">
              Maa Durga <span className="text-yellow-500">Sculptures</span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8">
              Our Mata Ji sculptures represent strength, devotion and
              divine beauty. We carefully craft every detail to create
              meaningful artwork that connects with faith and tradition.
            </p>

          </div>

        </div>
      </section>


      {/* VISION & MISSION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0D111B]">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">

          <div className="p-6 sm:p-8 lg:p-10 border border-gray-800 hover:border-yellow-500/50 transition">

            <span className="font-orbitron text-3xl sm:text-4xl text-yellow-500">
              01
            </span>

            <h2 className="font-orbitron text-xl sm:text-2xl font-bold mt-6 sm:mt-7">
              OUR VISION
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-4 sm:mt-5">
              To create meaningful and timeless sculptures that
              bring imagination, creativity and artistic expression
              into the world.
            </p>

          </div>

          <div className="p-6 sm:p-8 lg:p-10 border border-gray-800 hover:border-yellow-500/50 transition">

            <span className="font-orbitron text-3xl sm:text-4xl text-yellow-500">
              02
            </span>

            <h2 className="font-orbitron text-xl sm:text-2xl font-bold mt-6 sm:mt-7">
              OUR MISSION
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mt-4 sm:mt-5">
              To turn customer ideas into quality sculptures through
              creative thinking, skilled craftsmanship and attention
              to every detail.
            </p>

          </div>

        </div>
      </section>


      {/* OUR VALUES */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-16">

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[4px] mb-5">
              WHAT DEFINES US
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
              OUR <span className="text-yellow-500">VALUES</span>
            </h2>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">

            {values.map((value) => (
              <div
                key={value.number}
                className="p-6 sm:p-8 bg-[#0D111B] border border-gray-800 hover:border-yellow-500/50 transition"
              >

                <span className="font-orbitron text-3xl text-yellow-500">
                  {value.number}
                </span>

                <h3 className="font-orbitron text-lg sm:text-xl mt-6 sm:mt-7">
                  {value.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4 sm:mt-5">
                  {value.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* OUR EXPERTISE */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0D111B]">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-16">

            <p className="text-yellow-500 text-xs sm:text-sm tracking-[4px] mb-5">
              OUR SPECIALIZATION
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl lg:text-5xl font-bold">
              OUR <span className="text-yellow-500">EXPERTISE</span>
            </h2>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">

            {expertise.map((item, index) => (
              <div
                key={item}
                className="p-5 sm:p-7 border border-gray-800 flex items-center gap-4 sm:gap-5 hover:border-yellow-500/50 transition"
              >

                <span className="font-orbitron text-yellow-500 shrink-0">
                  0{index + 1}
                </span>

                <h3 className="font-semibold text-sm sm:text-base">
                  {item}
                </h3>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* CTA SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12">

        <div className="max-w-5xl mx-auto text-center">

          <p className="text-yellow-500 text-xs sm:text-sm tracking-[4px] mb-6">
            LET'S CREATE TOGETHER
          </p>

          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            HAVE AN IDEA?
            <br />
            <span className="text-yellow-500">
              LET'S SHAPE IT.
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-6 sm:mt-7 max-w-xl mx-auto leading-7 sm:leading-8">
            Tell us about your idea and let's turn it into
            something extraordinary.
          </p>

          <Link
            to="/get-quote"
            className="inline-block mt-8 sm:mt-10 px-7 sm:px-9 py-3 sm:py-4 bg-yellow-500 text-black font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition"
          >
            START YOUR PROJECT →
          </Link>

        </div>
      </section>

    </main>
  );
}

export default About;