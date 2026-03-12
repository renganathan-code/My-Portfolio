import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Name and Role */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold">Renganathan</h2>
          <p className="text-gray-400 text-sm">
            Full Stack Developer (MERN)
          </p>
        </div>

        {/* Contact Details */}
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            Email: renganathan@email.com
          </p>
          <p className="text-gray-400 text-sm">
            Phone: +91 9876543210
          </p>
        </div>

      </div>

      {/* Bottom line */}

      <div className="text-center text-gray-500 text-sm mt-6 border-t border-gray-700 pt-4">
        © 2026 Renganathan. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;