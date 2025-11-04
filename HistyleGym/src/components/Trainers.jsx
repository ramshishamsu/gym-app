import shanuImg from "../assets/images/shanif.jpg";
import ashImg from "../assets/images/ashw.jpg";

export default function Trainers() {
  const trainers = [
    {
      name: "Shanif",
      role: "Fitness Trainer",
      img: shanuImg,
    },
    {
      name: "Ashwell",
      role: "Gym Instructor",
      img: ashImg,
    },
  ];

  return (
    <section
      id="trainers"
      className="py-20 text-center bg-gradient-to-b from-black via-red-900 to-black text-white"
    >
      <h2 className="text-4xl font-extrabold mb-12 text-yellow-400 drop-shadow-lg">
        Meet Our Trainers
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto px-6">
        {trainers.map((t, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 group border border-red-700"
          >
            {/* Trainer Image */}
            <img
              src={t.img}
              alt={t.name}
              className="w-full h-96 object-contain bg-black brightness-90 group-hover:brightness-100 transition duration-300"
            />

            {/* Overlay Details */}
            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent py-6">
              <h3 className="text-2xl font-bold text-yellow-400">{t.name}</h3>
              <p className="text-gray-300">{t.role}</p>

              <div className="mt-3 flex justify-center gap-5">
                <a
                 
                  className="text-gray-400 hover:text-yellow-400 transition text-2xl"
                >
                </a>
                <a
                  
                  className="text-gray-400 hover:text-yellow-400 transition text-2xl"
                >
                </a>
                <a
                  
                  className="text-gray-400 hover:text-yellow-400 transition text-2xl"
                >
              
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
