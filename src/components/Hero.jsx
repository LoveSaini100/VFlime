import React from "react";
import logo from "../assets/VFilms.png";
import background from "../assets/background.png";

export default function VFilms() {
  return (
    <section className="relative min-h-[150dvh] w-screen bg-[#faebe5] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Mandala background pattern */}
      <div className="absolute inset-0 flex justify-center items-center opacity-25">
        <img
          src={background}
          alt="background pattern"
          className="w-full h-full object-cover md:object-contain"
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto px-4">
        {/* Left: Logo */}
        <div className="flex flex-col items-center md:items-start justify-center">
          <img
            src={logo}
            alt="V Films Logo"
            className="w-[200px] md:w-[280px] object-contain"
          />
        </div>

        {/* Right: Text Section */}
        <div className="max-w-2xl text-center md:text-left">
          <h1 className="text-3xl md:text-5xl italic font-['Dancing_Script',cursive] text-[#1a1a1a] mb-4 leading-snug">
            Varnan is where stories find <br />
            their voice and form
          </h1>

          <p className="text-orange-600 font-medium mb-6 text-lg">
            Films . Brands . Art
          </p>

          <p className="text-black leading-relaxed text-[16px] md:text-[17px]">
            Since 2009, V has been telling stories — stories of people, their
            journeys, and the places that shape them. Some begin in polished
            boardrooms, others in humble village squares. But every story starts
            the same way — by listening with intention. V believes it takes
            trust, patience, and an eye for the unseen to capture what truly
            matters. V doesn’t just tell stories — V honors them.
          </p>
        </div>
      </div>
    </section>
  );
}
