import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <div
      className="bg-black text-white pt-5 pb-16 h-[calc(100vh-200px)]  overflow-y-auto scrollbar-hide"
      id="about"
    >
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center md:space-x-12">
          <Image
            src="/jaishreePic.jpg"
            alt="Jaishree"
            width={288} // Equivalent to w-72
            height={320} // Equivalent to h-80
            className="rounded object-cover mb-8 md:mb-0"
          />

          <div className="flex-1">
            <p className="text-lg mb-8">
              I am a passionate Frontend Developer with a keen eye for detail
              and a love for creating seamless, user-friendly web interfaces.
              With a strong foundation in HTML, CSS, and JavaScript,ReactJs,
              NextJs. I specialize in building responsive and interactive
              websites that offer an exceptional user experience. I have
              experience working with modern frameworks like React and
              Vanila-Js, which allow me to bring dynamic, scalable solutions to
              life.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  HTML & CSS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 transform transition-transform duration-300 hover:scale-105 rounded-full w-10/12 h-2.5"></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  React JS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 transform transition-transform duration-300 hover:scale-105 rounded-full w-11/12 h-2.5"></div>
                </div>
              </div>

              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  Node JS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 transform transition-transform duration-300 hover:scale-105 rounded-full w-9/12 h-2.5"></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  React JS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 transform transition-transform duration-300 hover:scale-105 rounded-full w-11/12 h-2.5"></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  Next JS
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 transform transition-transform duration-300 hover:scale-105 rounded-full w-12/12 h-2.5"></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  React-Native
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 transform transition-transform duration-300 hover:scale-105 rounded-full w-5/12 h-2.5"></div>
                </div>
              </div>
              <div className="mt-12 flex justify-between text-center">
                <div className="mt-4">
                  <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                    1+
                  </h3>
                  <p>Years Experience</p>
                </div>
                <div className="mt-4">
                  <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                    10+
                  </h3>
                  <p>Projects Completed</p>
                </div>
                <div className="mt-4">
                  <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                    10+
                  </h3>
                  <p>Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
