import Profile from "../assets/profile.jpeg";
import Footer from "./Footer"

const About = () => {
  return (
    <div className="px-6 md:px-20 py-20 bg-gray-50">

      {/* TITLE */}

      <h2 className="text-center text-4xl md:text-5xl font-bold mb-16">
        About <span className="text-indigo-600">Me</span>
      </h2>


      {/* ABOUT CONTENT */}

      <div className="flex flex-col md:flex-row items-center gap-12 mb-20">

        {/* IMAGE */}

        <div className="md:w-1/2 flex justify-center">
          <img
            src={Profile}
            alt="Profile"
            className="w-64 md:w-96 rounded-2xl shadow-xl"
          />
        </div>


        {/* TEXT */}

        <div className="md:w-1/2">

          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            MERN Stack Developer
          </h3>

          <p className="text-gray-600 leading-relaxed mb-4">
            I am a passionate Full Stack Developer who enjoys building
            responsive and modern web applications using the MERN stack.
            I love solving problems and creating user-friendly interfaces.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            Currently pursuing B.Tech in Information Technology and
            continuously improving my development skills by building
            real-world projects.
          </p>


          {/* INFO BOXES */}

          <div className="grid grid-cols-2 gap-6 mt-8">

            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="text-xl font-bold text-indigo-600">6+</h4>
              <p className="text-gray-600 text-sm">
                Projects Completed
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="text-xl font-bold text-indigo-600">MERN</h4>
              <p className="text-gray-600 text-sm">
                Tech Stack
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="text-xl font-bold text-indigo-600">4+</h4>
              <p className="text-gray-600 text-sm">
                Months Experience
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="text-xl font-bold text-indigo-600">2027</h4>
              <p className="text-gray-600 text-sm">
                Graduation Year
              </p>
            </div>

          </div>

        </div>

      </div>


      {/* PROJECT LIST */}

      <div>

        <h3 className="text-3xl font-bold text-center mb-10">
          My <span className="text-indigo-600">Projects</span>
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* PROJECT 1 */}

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">
              E-Commerce Website
            </h4>
            <p className="text-gray-600 text-sm mb-3">
              Full stack shopping website built using React, Node.js
              and MongoDB with cart and payment system.
            </p>
            <a
              href="https://yourprojectlink.com"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 font-semibold"
            >
              View Project →
            </a>
          </div>


          {/* PROJECT 2 */}

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">
              Portfolio Website
            </h4>
            <p className="text-gray-600 text-sm mb-3">
              Personal developer portfolio showcasing projects,
              blogs and technical skills.
            </p>
            <a
              href="https://yourprojectlink.com"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 font-semibold"
            >
              View Project →
            </a>
          </div>


          {/* PROJECT 3 */}

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">
              Blog Platform
            </h4>
            <p className="text-gray-600 text-sm mb-3">
              Blog platform where users can create and share
              technical articles built with MERN stack.
            </p>
            <a
              href="https://yourprojectlink.com"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 font-semibold"
            >
              View Project →
            </a>
          </div>

        </div>

      </div>
      <Footer/>

    </div>
  );
};

export default About;