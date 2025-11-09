import React from "react";
import stat1 from "../assets/stat1.webp";
import stat2 from "../assets/stat2.webp";
import stat3 from "../assets/stat3.webp";
import sunset from "../assets/sunset.webp";
import background from "../assets/background.png";

const brands = [
  "CocaCola",
  "Nike",
  "TED",
  "Adobe",
  "Arion",
  "Spotify",
  "Apple",
  "Google",
  "Meta",
  "Netflix",
  "DF",
  "Observe",
];

const AboutVFilms = () => {
  return (
    <section className="relative h-screen w-full bg-[#faebe5] flex flex-col md:flex-row justify-center md:justify-between items-center px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 flex justify-center items-center opacity-20">
                <img
                  src={background}
                  alt="background pattern"
                  className="w-[100%] md:w-[100%] object-contain"
                />
                </div>
      {/* LEFT SECTION */}
      <div className="md:w-1/2 flex flex-col items-center md:items-start justify-center space-y-6 relative z-30">
        <h2 className="text-2xl md:text-3xl font-serif text-[#1a1a1a] leading-snug text-center md:text-left">
          A montage of familiar faces and names.
        </h2>

        <p className="text-[#1a1a1a] text-xl md:text-xl leading-relaxed text-center md:text-center max-w-md">
          Some stories come from the biggest names.
          <br />
          Others begin with bold, rising voices.
          <br />
          We’ve been fortunate to walk alongside both –
          <br />
          listening, creating, and building stories that matter.
        </p>

        {/* SIMPLE STATS */}
        <div className="flex justify-center md:justify-start items-center gap-6 mt-6">
          <img
            src={stat1}
            alt="Projects"
            className="w-24 md:w-40 drop-shadow-md hover:scale-105 transition-transform duration-300"
          />
          <img
            src={stat2}
            alt="Happy Clients"
            className="w-24 md:w-40 drop-shadow-md hover:scale-105 transition-transform duration-300"
          />
          <img
            src={stat3}
            alt="Experts Team"
            className="w-24 md:w-40 drop-shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="md:w-1/2 flex flex-col justify-center items-center md:items-end relative">
        <p className="text-[#1a1a1a] italic font-['Dancing_Script',cursive] text-[1.6rem] md:text-4xl leading-relaxed md:max-w-xl md:pr-10 text-center md:text-center z-20">
          Every project is more than just a brief –
          <br />
          it’s a new chapter waiting to be written.
          <br />
          Together, we’ve crafted tales that inspire,
          <br />
          connect, and endure.
        </p>

        {/* BRAND ORBIT + IMAGE */}
        <div className="relative flex justify-center md:justify-end items-center mt-10 md:mt-14">
          {/* Orbit Container */}
          <div className="absolute w-[34rem] h-[34rem] rounded-full animate-[spin_55s_linear_infinite] z-10">
            {brands.map((brand, i) => (
              <span
                key={i}
                className="absolute text-[#e36414] font-semibold text-base md:text-lg"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: `rotate(${
                    i * (360 / brands.length)
                  }deg) translate(15rem) rotate(-${
                    i * (360 / brands.length)
                  }deg)`,
                }}
              >
                {brand}
              </span>
            ))}
          </div>

          {/* Center Illustration */}
          <img
            src={sunset}
            alt="sunset illustration"
            className="w-[75%] md:w-[80%] opacity-90 relative z-20"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutVFilms;
