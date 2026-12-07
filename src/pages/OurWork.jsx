import { useState } from "react";
import { Link } from "react-router-dom";

function OurWork() {
  const categories = [
    "All Work",
    "Metal Work",
    "Fibre Work",
    "Clay Work",
    "Paper Mache",
    "Portrait Sculptures",
  ];

  const projects = [
    { id: 1, title: "Indian Soldier", category: "Metal Work" , image: "/Sipahi.jpeg" },
    { id: 2, title: "Avantika Bai", category: "Fibre Work" ,image: "/avantika_4k_cropped.webp"},
    { id: 3, title: "Traditional Clay Art", category: "Clay Work" , image: "/DadiClay.jpeg"},
    { id: 4, title: "Bhole Baba", category: "Paper Mache" , image: "/BholeBaba.jpeg"},
    { id: 5, title: "Portrait", category: "Portrait Sculptures" , image: "/scult.jpeg"},
    { id: 6, title: "Uttham Singh", category: "Metal Work", image: "/utham.jpeg" },
    { id: 7, title: "Laxmi Bai", category: "Fibre Work" , image: "/LaxmiBai.jpeg"},
    { id: 8, title: "Sri Guru Bhaskaracharya", category: "Clay Work" , image: "/saant.jpeg"},
    { id: 9, title: "Lord Ganesh ji", category: "Murti" , image: "/Ganeshji.jpeg"},
    { id: 10, title: "Lord Ganesh ji", category: "Clay Work" , image: "/DamruWaleGaneshji.jpeg"},
    { id: 11, title: "Subhash Chandra Bose", category: "Fibre Work" , image: "/Subhashchandrabose.jpeg"},
    { id: 12, title: "Lord Girraj ji", category: "Fibre Work" , image: "/girraj ji.jpeg"},
    { id: 13, title: "Lord Girraj ji", category: "Clay Work" , image: "/girraj ji2.jpeg"},
    { id: 14, title: "Lord Krishna ji", category: "Fibre Work" , image: "/Krishnaji.jpeg"},
    { id: 15, title: "Bheem Rao Ambedkar", category: "Portrait Sculptures" , image: "/bheem.jpeg"},
    { id: 16, title: "Custom Sculture", category: "Portrait Sculptures" , image: "/pagdiClay.jpeg"},
    { id: 17, title: "Asoka Istham", category: "Fibre Work" , image: "/ashoke.jpeg"},
    { id: 18, title: "Saraswati Mata", category: "Clay Work" , image: "/BadiSaraswati.jpeg"},
    { id: 19, title: "Saraswati Mata", category: "Fibre Work" , image: "/saraswati.jpeg"},
    { id: 20, title: "Ram ji", category: "Paper Mache" , image: "/Ramji.jpeg"},
    { id: 21, title: "Shankar ji", category: "Paper Mache" , image: "/Shankarji.jpeg"},
  ];

  const [activeCategory, setActiveCategory] = useState("All Work");

  const filteredProjects =
    activeCategory === "All Work"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="bg-[#080B12] text-white min-h-screen w-full min-w-0 overflow-hidden pt-16 sm:pt-20">
      {/* HERO SECTION */}
      <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 text-xs sm:text-sm tracking-[3px] sm:tracking-[5px] mb-5 sm:mb-6">
            OUR CREATIVE COLLECTION
          </p>

          <h1 className="font-orbitron text-3xl sm:text-5xl md:text-6xl font-bold">
            OUR <span className="text-yellow-500">WORK</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-6 sm:mt-8 leading-7 sm:leading-8">
            Explore our collection of artistic creations. Every sculpture
            represents creativity, imagination and dedication to art.
          </p>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          {/* SECTION HEADING */}
          <div className="mb-8 sm:mb-12">
            <p className="text-yellow-500 text-xs sm:text-sm tracking-[4px] mb-4">
              EXPLORE OUR CREATIONS
            </p>

            <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold">
              ART <span className="text-yellow-500">GALLERY</span>
            </h2>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-nowrap sm:flex-wrap gap-3 mb-8 sm:mb-12 overflow-x-auto pb-3 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-4 sm:px-5 py-3 text-xs sm:text-sm border transition duration-300 ${
                  activeCategory === category
                    ? "bg-yellow-500 text-black border-yellow-500"
                    : "border-gray-700 text-gray-400 hover:border-yellow-500 hover:text-yellow-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PROJECT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-[#0D111B] border border-gray-800 hover:border-yellow-500/60 transition duration-300 min-w-0"
              >
                {/* IMAGE PLACEHOLDER */}
                {/* IMAGE PLACEHOLDER */}
                <div className="w-full h-[250px] sm:h-[280px] bg-[#0D111B] border-b border-yellow-500/20 overflow-hidden flex items-center justify-center p-2">
                  {project.image ? (
                    <a
                      href={project.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-full flex items-center justify-center cursor-pointer"
                      title="Click to view full image"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                      />
                    </a>
                  ) : (
                    <p className="text-gray-600 text-sm">Image Coming Soon</p>
                  )}
                </div>

                {/* PROJECT DETAILS */}
                <div className="p-5 sm:p-6">
                  <p className="text-yellow-500 text-xs tracking-widest">
                    {project.category}
                  </p>

                  <h3 className="font-orbitron text-base sm:text-lg font-semibold mt-3">
                    {project.title}
                  </h3>

                  <div className="w-10 h-[2px] bg-yellow-500 mt-5 group-hover:w-20 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>

          {/* EMPTY STATE */}
          {filteredProjects.length === 0 && (
            <p className="text-center text-gray-400 py-16 text-sm sm:text-base">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>

      {/* CUSTOM PROJECT CTA */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 bg-[#0D111B]">
        <div className="max-w-5xl mx-auto text-center border border-yellow-500/30 p-6 sm:p-10 md:p-16">
          <p className="text-yellow-500 text-xs sm:text-sm tracking-[4px] mb-6">
            HAVE SOMETHING IN MIND?
          </p>

          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            YOUR IDEA.
            <br />
            <span className="text-yellow-500">OUR CRAFT.</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-6 sm:mt-7 leading-7 sm:leading-8">
            Looking for a custom sculpture? Share your idea with us and let's
            create something special together.
          </p>

          <Link
            to="/get-quote"
            className="inline-block mt-8 sm:mt-10 px-7 sm:px-9 py-3 sm:py-4 bg-yellow-500 text-black font-semibold text-xs sm:text-sm hover:bg-yellow-400 transition"
          >
            REQUEST A QUOTE →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default OurWork;
