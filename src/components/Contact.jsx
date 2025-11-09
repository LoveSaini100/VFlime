import React from "react";

const Contact = () => {
  return (
    <section
      className="relative min-h-[100dvh] w-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 overflow-hidden"
      style={{
        backgroundColor: "#faebe5",
        backgroundImage:
          "url('/mandala-bottom-left.png'), url('/mandala-top-right.png')",
        backgroundPosition:
          "bottom -120px left -120px, top -120px right -120px",
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundSize: "450px, 400px",
      }}
    >
      {/* Left Section */}
      <div className="max-w-lg text-left z-10 flex flex-col justify-center min-h-[60vh] md:min-h-[80vh]">
        <p className="text-[#333] mb-3 leading-relaxed text-lg md:text-xl">
          Whether you have an idea, a question, or simply want to explore how we
          can work together, we’re just a message away.
          <br />
          <br />
          Let’s catch up over coffee.
          <br />
          Great stories always begin with a good conversation.
        </p>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 z-10 flex flex-col justify-center min-h-[80vh]">
        <h2 className="text-3xl md:text-4xl font-serif text-center text-[#1a1a1a] mb-3">
          Join the Story
        </h2>
        <p className="text-center text-gray-700 mb-6 text-lg">
          Ready to bring your vision to life? Let’s talk.
        </p>

        <form className="flex flex-col gap-4 max-w-md mx-auto w-full">
          <input
            type="text"
            placeholder="Your name*"
            className="p-3 bg-white border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-[#f26b38]"
          />
          <input
            type="email"
            placeholder="Your email*"
            className="p-3 bg-white border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-[#f26b38]"
          />
          <input
            type="tel"
            placeholder="Phone"
            className="p-3 bg-white border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-[#f26b38]"
          />
          <textarea
            placeholder="Your message*"
            rows="4"
            className="p-3 bg-white border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-[#f26b38]"
          ></textarea>

          <button
            type="submit"
            className="bg-[#f26b38] text-white px-8 py-3 rounded-full mx-auto hover:bg-[#d95928] transition"
          >
            Submit
          </button>
        </form>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 text-center text-sm text-[#f26b38] font-semibold">
          <a href="mailto:vernita@varnanfilms.co.in">
            vernita@varnanfilms.co.in
          </a>
          <span>+91 98736 84567</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
