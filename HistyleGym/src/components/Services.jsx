import ptImg from "../assets/images/pt.jpg";
export default function Services() {
  const services = [
    {
      title: "Strength Training",
      desc: "Build muscle and power with our expert-guided strength programs and advanced gym equipment.",
      img: "https://media.istockphoto.com/id/615883260/photo/difficult-doesnt-mean-impossible.webp?a=1&b=1&s=612x612&w=0&k=20&c=Wl9-JMMd5yE7iJs6867lF2XLGaycehFXn2TOckWR8LY=",
    },
    {
      title: "Cardio Sessions",
      desc: "Boost endurance, burn calories, and improve heart health using our modern cardio machines.",
      img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Personal Training",
      desc: "Experience focused training built around your body and lifestyle. Progress faster with expert guidance every step of the way.",
      img: ptImg,
    },
  ];

  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-gray-900 to-black text-white text-center"
    >
      <h2 className="text-4xl font-extrabold mb-10 text-yellow-400">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 group"
          >
            {/* Image */}
            <div className="h-52 overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6 text-left">
              <h3 className="text-2xl font-semibold text-yellow-400 mb-2">
                {s.title}
              </h3>
              <p className="text-gray-300">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
