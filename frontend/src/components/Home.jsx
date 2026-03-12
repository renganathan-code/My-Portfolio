import {
  FaGithub,
  FaLinkedin,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt
} from "react-icons/fa";

import { SiJavascript, SiMongodb, SiTailwindcss } from "react-icons/si";
import Footer from "./Footer"
import Profile from "../assets/profile.jpeg"
import P1 from "../assets/p1.png"
import P2 from "../assets/p2.png"
import P3 from "../assets/p3.png"

const Home = () => {
  return (
    <div className="bg-violet-50 text-gray-800">

      {/* HERO SECTION */}

      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6">

        <img
  src={Profile}
  alt="profile"
  className="w-72 h-72 rounded-full object-cover border-4 border-violet-500 shadow-xl hover:scale-105 transition duration-300 cursor-pointer"
/>

        <div className="max-w-lg text-center md:text-left">

          <h1 className="text-5xl font-bold">
            Hi 👋 I'm <span className="text-violet-600">Renganathan</span>
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            I am currently pursuing a B.Tech in Information Technology with a strong interest in MERN stack and web development.
            I enjoy building responsive and user-friendly web applications using JavaScript, React, and Node.js.
            I am eager to learn, work on real-world projects, and grow as a web developer through continuous learning
          </p>

          <div className="flex gap-6 justify-center md:justify-start mt-6 text-2xl">

            <a href="https://github.com" target="_blank">
              <FaGithub className="hover:text-violet-600 cursor-pointer" />
            </a>

            <a href="https://linkedin.com" target="_blank">
              <FaLinkedin className="hover:text-violet-600 cursor-pointer" />
            </a>

          </div>

          <button className="mt-6 bg-violet-600 text-white px-6 py-3 rounded-lg hover:bg-violet-700 transition">
            View My Work
          </button>

        </div>

      </section>

      {/* SKILLS */}

      <section className="py-5">

        <h2 className="text-4xl text-center font-bold text-violet-600 mb-12 ">
          Tech Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 px-10 text-center">

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <FaHtml5 className="text-5xl mx-auto text-orange-500" />
            <p className="mt-3">HTML</p>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <FaCss3Alt className="text-5xl mx-auto text-blue-500" />
            <p className="mt-3">CSS</p>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <SiJavascript className="text-5xl mx-auto text-yellow-400" />
            <p className="mt-3">JavaScript</p>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <FaReact className="text-5xl mx-auto text-cyan-400" />
            <p className="mt-3">React</p>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <FaNodeJs className="text-5xl mx-auto text-green-500" />
            <p className="mt-3">Node.js</p>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <SiMongodb className="text-5xl mx-auto text-green-600" />
            <p className="mt-3">MongoDB</p>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer">
            <SiTailwindcss className="text-5xl mx-auto text-sky-400" />
            <p className="mt-3">Tailwind</p>
          </div>

        </div>

      </section>

      {/* PROJECTS */}

      <section className="py-20 bg-violet-50">

      <h2 className="text-4xl font-bold text-center text-violet-600 mb-12">
        My Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-16">

        {/* Project 1 */}

        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">

          <img
            src={P1}
            alt="Nexamart-image"
            className="w-full h-72 object-cover"
          />

          <div className="p-6">

            <h3 className="text-xl font-semibold text-gray-800">
              Nexamart Ecommerce Website
            </h3>

            <p className="text-gray-600 mt-2">

            </p>

            <a
              href="https://nexa-mart-one.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="mt-4 bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 transition cursor-pointer">
                Live Demo
              </button>
            </a>

          </div>

        </div>

        {/* Project 2 */}

        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">

          <img
            src={P2}
            alt="Netflix-login-page-image"
            className="w-full h-72 object-cover"
          />

          <div className="p-6">

            <h3 className="text-xl font-semibold text-gray-800">
              Netflix Login Page
            </h3>

            <p className="text-gray-600 mt-2">

            </p>

            <a
              href="https://netflix-login-page-puce.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="mt-4 bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 transition cursor-pointer">
                Live Demo
              </button>
            </a>

          </div>

        </div>

        {/* Project 3 */}

        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">

          <img
            src={P3}
            alt="Trip-Advisor-Clone-image"
            className="w-full h-72 object-cover"
          />

          <div className="p-6">

            <h3 className="text-xl font-semibold text-gray-800">
              Trip Advisor Clone
            </h3>

            <p className="text-gray-600 mt-2">

            </p>

            <a
              href="https://trip-advisor-clone-seven.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="mt-4 bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 transition cursor-pointer">
                Live Demo
              </button>
            </a>

          </div>

        </div>

      </div>

    </section>

      <div className="flex justify-center items-center py-16 px-4">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg text-center">

        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Interested to connect with me?
        </h2>

        <p className="text-gray-600 mb-6">
          Feel free to connect with me on LinkedIn or check out my projects on GitHub.
        </p>

        {/* Icons */}

        <div className="flex justify-center gap-8">

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition"
          >
            <FaLinkedin size={28} />
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="bg-black text-white p-4 rounded-full shadow-lg hover:scale-110 transition"
          >
            <FaGithub size={28} />
          </a>

        </div>

      </div>

    </div>
    <Footer/>

    </div>
  );
};

export default Home;