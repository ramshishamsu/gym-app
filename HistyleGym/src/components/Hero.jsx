import histyleimg from "../assets/images/histyle.jpg"
import { useState, useEffect } from "react";

const slides = [
  {
    image:
      histyleimg,
    title: "Transform Your Body",
    text: "Join Hi Style Fitness and start your fitness journey today!",
  },
  {
    image:
      "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=1400&q=80",
    title: "Push Beyond Limits",
    text: "Train hard, eat clean, and stay consistent.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1400&q=80",
    title: "Stronger Every Day",
    text: "Your transformation starts now!",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000); // slide every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        ></div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 p-10">
        <h2 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          {slides[current].title}
        </h2>
        <p className="text-lg mb-6">{slides[current].text}</p>
        <a
          href="#pricing"
          className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
        >
          Get Started
        </a>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 flex gap-2 justify-center w-full">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-yellow-400" : "bg-white/50"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
