import React from "react";
import NoteImage from "../assets/group9.webp";
import IndiaGate from "../assets/indiagate.svg";
import Silhouettes from "../assets/group2.svg";
import BrandingArrow from "../assets/Branding Experts.svg";
import FilmArrow from "../assets/Film maker.svg";
import ArtArrow from "../assets/Art curator.svg";
import background from "../assets/background.png";

const AboutTeam = () => {
  return (
    <section className="relative min-h-[100dvh] w-screen bg-[#faebe5] flex flex-col md:flex-row justify-center items-center overflow-hidden px-8 md:px-20 gap-10">
      {/* === Background Mandala === */}
      <div className="absolute inset-0 flex justify-center items-center opacity-20">
        <img
          src={background}
          alt="background pattern"
          className="w-full h-full object-cover md:object-contain"
        />
      </div>

      {/* === LEFT COLUMN === */}
      <div className="relative flex flex-col items-center justify-center h-full w-full md:w-1/2 z-10">
        {/* Note Image */}
        <div className="absolute top-[-220px] md:top-[-300px] left-[50%] md:left-[40%] transform -translate-x-1/2 md:-translate-x-1/2 w-[280px] md:w-[520px] rotate-[-6deg] z-1">
          <img src={NoteImage} alt="Story note" className="w-full h-auto" />
        </div>

        {/* India Gate */}
        <div className="absolute bottom-[-40px] md:bottom-[-400px] right-[50%] md:left-[-100px] w-[150px] md:w-[380px] opacity-90">
          <img src={IndiaGate} alt="India Gate" className="w-full h-auto" />
        </div>
      </div>

      {/* === RIGHT COLUMN === */}
      <div className="relative flex flex-col justify-center items-center w-full md:w-1/2 z-10 mt-40 md:mt-0">
        {/* Arrows */}
        <img
          src={BrandingArrow}
          alt="Branding Experts Arrow"
          className="absolute bottom-[100px] left-[200px] md:left-[320px] w-[120px] md:w-[280px]"
        />
        <img
          src={FilmArrow}
          alt="Film Makers Arrow"
          className="absolute bottom-[400px] left-[220px] md:left-[300px] w-[140px] md:w-[160px]"
        />
        <img
          src={ArtArrow}
          alt="Art Curators Arrow"
          className="absolute top-[0px] left-[0px] md:left-[60px] w-[120px] md:w-[100px] rotate-[-35deg]"
        />

        {/* Silhouettes */}
        <img
          src={Silhouettes}
          alt="Silhouette Group"
          className="w-[320px] md:w-[460px] h-auto"
        />

        {/* Text and Button */}
        <div className="mt-10 text-center">
          <h1 className="text-[#1a1a1a] text-lg md:text-3xl font-medium leading-snug">
            Take a closer look at the stories V bring to life.
          </h1>
          <button className="mt-5 px-8 py-3 bg-[#e2633c] text-white rounded-full shadow hover:bg-[#d1552f] transition">
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
