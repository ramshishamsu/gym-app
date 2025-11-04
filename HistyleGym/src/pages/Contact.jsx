export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 text-center bg-gradient-to-b from-black via-gray-900 to-red-950 text-white"
    >
      <h2 className="text-4xl font-extrabold mb-8 text-yellow-400 drop-shadow-lg">
        Contact Us
      </h2>
      <p className="text-gray-300 mb-10 max-w-xl mx-auto">
        Have questions or want to start your fitness journey? Reach out to us — we’ll get back to you soon!
      </p>

      {/* Contact Form */}
      <form className="max-w-md mx-auto flex flex-col gap-5 bg-gray-900/60 p-8 rounded-2xl shadow-lg border border-red-800 backdrop-blur-md">
        <input
          type="text"
          placeholder="Your Name"
          className="bg-gray-800 border border-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="bg-gray-800 border border-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
          required
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="bg-gray-800 border border-gray-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none resize-none"
        ></textarea>

        <button className="bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 transition shadow-md">
          Send Message
        </button>
      </form>

      {/* Contact Info */}
    <div className="mt-10 text-gray-400 space-y-3">
  <p>
    📧 Email:{" "}
    <span className="text-yellow-400">info@histyle.com</span>
  </p>

  <p className="flex justify-center items-center gap-3">
    <a
      href="https://wa.me/919961666262"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-green-400 hover:text-green-300 transition"
    >
      <i className="fab fa-whatsapp text-2xl"></i>
      +91 99 61 66 6262 
    </a>
  </p>

  <p className="flex justify-center items-center gap-3">
    <a
      href="tel:+918891963692"
      className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition"
    >
      <i className="fas fa-phone-alt text-2xl"></i>
      +91 88 91 96 3692 
    </a>
  </p>

  <p>
    📍 Address:{" "}
    <span className="text-yellow-400">
      Hi Style Fitness Center, Malootty Textiles, Near Shoranur Juma Masjid.
    </span>
  </p>
</div>



      {/* Google Map */}
      <div className="mt-12 max-w-4xl mx-auto rounded-2xl overflow-hidden border border-red-800 shadow-lg">
        <iframe
          title="Hi Style Fitness Center Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.595141890395!2d76.26736907408733!3d10.765652659394313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7c4ab2368c291%3A0x41192aace0ec0e51!2sHiStyle%20Fitness%20Centre%20and%20Gym!5e0!3m2!1sen!2sin!4v1761996518166!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}

