import { useState } from "react";

import client1 from "../assets/images/transformation.jpg";
import client2 from "../assets/images/transform.jpg";
import client3 from "../assets/images/gym image transformation.jpg";
import client4 from "../assets/images/transformation1.jpg";
import client5 from "../assets/images/gym.jpg"
import client6 from "../assets/images/gym notice.jpg"
import client7 from "../assets/images/trainer.jpg"
import client8 from "../assets/images/vipin.jpg"
import client9 from "../assets/images/gym2.webp"

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [client1, client2, client3, client4, client5, client6, client7,client8, client9];

  return (
    <section
      id="gallery"
      className="py-20 bg-gradient-to-b from-black via-gray-900 to-red-950 text-center text-white"
    >
      <h2 className="text-4xl font-extrabold mb-12 text-yellow-400 drop-shadow-lg">
        Our Satisfied Clients
      </h2>

      {/* GALLERY GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-lg group border border-red-800 cursor-pointer"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Client ${index + 1}`}
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500 brightness-75 group-hover:brightness-100"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
              <p className="text-yellow-400 text-lg font-semibold">
                
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX POPUP */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative">
            <img
              src={selectedImage}
              alt="Enlarged client"
              className="max-w-[90vw] max-h-[80vh] rounded-2xl shadow-2xl border border-yellow-400"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 bg-yellow-400 text-black font-bold rounded-full w-8 h-8 flex items-center justify-center hover:bg-yellow-300 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}













































































































