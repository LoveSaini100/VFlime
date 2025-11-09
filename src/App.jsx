import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutTeam from "./components/Aboutteam";
import AboutVFilms from "./components/About";
import Contact from "./components/Contact";

const App = () => {
  const containerRef = useRef(null);

  // Convert vertical scroll → horizontal scroll
  useEffect(() => {
    const el = containerRef.current;

    const handleWheel = (e) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      el.scrollBy({
        left: e.deltaY > 0 ? window.innerWidth : -window.innerWidth,
        behavior: "smooth",
      });
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const slideVariants = {
    hiddenLeft: { opacity: 0, x: -150 },
    hiddenRight: { opacity: 0, x: 150 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#faebe5] relative">
      <Navbar />

      {/* Horizontal Scroll Container */}
      <div
        ref={containerRef}
        className="flex h-full w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth"
      >
        {/* Home Section */}
        <motion.section
          className="flex-shrink-0 w-screen h-screen flex items-center justify-center snap-center"
          initial="hiddenLeft"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideVariants}
        >
          <Home />
        </motion.section>

        {/* About Team Section */}
        <motion.section
          className="flex-shrink-0 w-screen h-screen flex items-center justify-center snap-center"
          initial="hiddenRight"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideVariants}
        >
          <AboutTeam />
        </motion.section>

        {/* About V Films Section */}
        <motion.section
          className="flex-shrink-0 w-screen h-screen flex items-center justify-center snap-center"
          initial="hiddenLeft"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideVariants}
        >
          <AboutVFilms />
        </motion.section>

        {/* Contact Section */}
        <motion.section
          className="flex-shrink-0 w-screen h-screen flex items-center justify-center snap-center"
          initial="hiddenRight"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideVariants}
        >
          <Contact />
        </motion.section>
      </div>
    </div>
  );
};

export default App;
