import React from "react";

const projects = [
  {
    id: 1,
    name: "Retpro",
    technologies: "Next.js",
    image: "/RBR Logo 2.png",
    github: "https://github.com/AmanPatel2003/retired-but-ready",
    website: "https://retired-but-ready.vercel.app/",
  },

  // {
  //   id: 2,
  //   name: "Consent-Foundation",
  //   technologies: "Creating visually appealing and user-friendly web designs",
  //   image: "Consent Logo-30 - Copy.png",
  //   github: "https://github.com/Alfisha-Anjum/consent-Foundation",
  //   website: "https://consent-foundation.netlify.app/",
  // },
  {
    id: 2,
    name: "Concur",
    technologies: "React.js, Node.js",
    image: "/concur-logo.png",
    github: "https://github.com/concur-live/genie-frontend",
    website: "https://bahu-saas.vercel.app/",
  },
  {
    id: 3,
    name: "Catax",
    technologies: "Next.js",
    image:
      "https://media.licdn.com/dms/image/v2/C561BAQFkvPlliyfaPQ/company-background_10000/company-background_10000/0/1635235973252/catax_cover?e=2147483647&v=beta&t=wTXj0nzm53DvkPIv5auVbnV3dwk3-JYQE1GrASbVK7I",
    github: "https://github.com/cataxapp/2024",
    website: "https://2024-catax.vercel.app/",
  },

  // {
  //   id: 5,
  //   name: "Castody",
  //   technologies: "React.js, Next.js",
  //   image: "/castody-dark-mode.webp",
  //   github: "https://github.com/shivdeep2002/castody-2024",
  //   website: "https://castody-2024.vercel.app/",
  // },
  {
    id: 4,
    name: "Coflex",
    technologies: "HTML, TailwindCSS",
    image:
      "https://www.vitalitymedical.com/media/catalog/product/cache/de6c645b4ba0a0945c43c821ae2a0ac4/c/o/coflex-logo_1.png",
    github: "https://github.com/Alfisha-Anjum/poppins.html",
    website: "https://poppins-two.vercel.app/",
  },
  {
    id: 5,
    name: "Operose",
    technologies:
      "Creating visually appealing and user-friendly web designs by React-JS",
    image: "WhatsApp_Image_2024-08-25_at_6.35.05_PM-removebg-preview (1).png",
    github: "https://github.com/AmanPatel2003/rose",
    website: "https://rose-five-lime.vercel.app/",
  },
];

const Projects = () => {
  return (
    <div
      className="bg-black text-white pt-5 pb-16 h-[calc(100vh-200px)]  overflow-y-auto scrollbar-hide "
      id="projects"
    >
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center py-3">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 rounded-lg object-cover mb-4"
              />
              <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-400 mb-4">{project.technologies}</p>
              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href={project.website}
                  className="inline-block bg-gradient-to-r from-purple-400 to-pink-500 text-white px-4 py-2 rounded-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Website
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
