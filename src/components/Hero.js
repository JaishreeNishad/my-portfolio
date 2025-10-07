import React from "react";

const Hero = () => {
  return (
    <div className="bg-black text-white text-center py-16 h-screen">
      <img
        src="/jaishreePic.jpg"
        alt="Jaishree"
        width={288} // Equivalent to w-72
        height={320} // Equivalent to h-80
        className="mx-auto mb-8 w-48 h-48 rounded-full object-cover transform transition-tranform duration-300 hover:scale-105"
      />
      <h1 className="text-4xl font-bold">
        I'm{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from bg-green-400 to-blue-500">
          Jaishree Nishad
        </span>
        ,Front-End Developer
      </h1>
      <p className="mt-4 text-lg text-gray-300">
        I specialised in building modern and responsive applications
      </p>
      <div className="mt-8 space-x-4">
        <button className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 rounded-full px-4 py-2">
          Contact With Me
        </button>
        <button className="bg-gradient-to-r from-pink-500 to-yellow-500 text-white hidden md:inline hover:text-yellow-400 transform transition-transform duration-300 hover:scale-105 rounded-full px-4 py-2">
          Resume
        </button>
      </div>
    </div>
  );
};

export default Hero;
