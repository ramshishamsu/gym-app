import DpImg from "../assets/images/Dp.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-gray-900 via-black to-red-950 text-white"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Image */}
        <div className="relative group flex justify-center items-center">
          <div className="absolute w-80 h-80 bg-black/60 rounded-2xl shadow-inner"></div>

          <img
            src={DpImg}
            alt="About HiStyle"
            className="w-64 h-64 rounded-full object-cover shadow-[0_0_40px_rgba(255,215,0,0.4)] group-hover:scale-105 transition-transform duration-500 relative z-10"
          />

          <div className="absolute w-80 h-80 rounded-2xl bg-gradient-to-t from-red-900/40 to-transparent group-hover:opacity-0 transition-opacity duration-500"></div>
        </div>

        {/* Right: Content */}
        <div>
          <h2 className="text-4xl font-extrabold mb-6 text-yellow-400 drop-shadow-lg">
            About HiStyle
          </h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            At <span className="text-yellow-400 font-semibold">HiStyle</span>,
            we believe fitness is more than just a workout — it’s a lifestyle.
            Our state-of-the-art gym, professional trainers, and community
            environment help you achieve your fitness goals effectively.
          </p>
          <p className="text-gray-400 mb-8">
            Whether you're a beginner or a seasoned athlete, we provide
            personalized guidance, top-tier equipment, and a motivating
            atmosphere to help you transform your body and mind.
          </p>

          <a
            href="#services"
            className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
          >
            Explore Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
