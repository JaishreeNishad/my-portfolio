import React from "react";
import { FaEnvelope } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";

const Contacts = () => {
  return (
    <div
      className="bg-black text-white pt-5 pb-16 h-[calc(100vh-200px)]  overflow-y-auto scrollbar-hide"
      id="about"
    >
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center py-3">Contact Me</h2>
        <div className="flex flex-col md:flex-row items-center md:space-x-12">
          <div className="flex-1">
            <h3>Let's Talk</h3>
            <p>
              I am Open to discussing web development projects or partnership
              opportunities.
            </p>
            <div className="mb-4 mt-8">
              <FaEnvelope className="inline-block text-green-400 mr-2"></FaEnvelope>
              <a
                href="mailto:your_email@example.com"
                className="hover:underline"
              >
                jaysh2222@gmail.com
              </a>
            </div>
            {/* <div className="mb-4 mt-8">
              <FaPhone className="inline-block text-green-400 mr-2"></FaPhone>
              <span>+6263841606</span>
            </div> */}
            <div className="mb-4 mt-8">
              <FaMapMarkerAlt className="inline-block text-green-400 mr-2"></FaMapMarkerAlt>
              <span>
                Near Satyanarayan Temple RDA Colony , Raipur Chattisgarh, India
              </span>
            </div>
          </div>
          <div className="flex-1 w-full">
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full p-2 rounded border bg-gray-800  border-gray-600 focus:outline-none focus:border-green-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2">
                  email
                </label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full p-2 rounded border bg-gray-800 border-gray-600 focus:outline-none focus:border-green-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2">
                  Message
                </label>
                <textarea
                  type="text"
                  id="message"
                  name="message"
                  placeholder="Enter your message"
                  rows="5"
                  className="w-full p-2 rounded border bg-gray-800 border-gray-600 focus:outline-none focus:border-green-400"
                />
              </div>
              <button className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 rounded-full px-8 py-2">
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
