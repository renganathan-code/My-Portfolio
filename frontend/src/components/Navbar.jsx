import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "./config";
import { signOut } from "firebase/auth";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [log, setlog] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    auth.onAuthStateChanged(function (user) {
      if (user) {
        setlog(true);
      } else {
        setlog(false);
      }
    });
  }, []);

  function logOut() {
    signOut(auth).then(() => {
      navigate("/login");
    });
  }

  return (
    <>
      {/* NAVBAR */}

      <nav className="bg-white sticky top-0 shadow-lg px-6 py-5 flex justify-between items-center">

        {/* Logo */}

        <Link to="/">
          <h1 className="text-xl font-bold cursor-pointer">
            Renganathan
          </h1>
        </Link>

        {/* RIGHT SIDE */}

        <div className="flex items-center gap-4">

          {/* Desktop Menu */}

          <ul className="hidden md:flex gap-8 text-lg font-medium">

            <Link to="/">
              <li className="cursor-pointer hover:text-orange-500">
                Home
              </li>
            </Link>

            <Link to="/blogs">
              <li className="cursor-pointer hover:text-orange-500">
                Blogs
              </li>
            </Link>

            <Link to="/about">
              <li className="cursor-pointer hover:text-orange-500">
                About
              </li>
            </Link>

          </ul>

          {/* Login / Logout */}

          {log ? (
            <button
              onClick={logOut}
              className="bg-orange-500 px-4 py-2 rounded text-white hover:bg-orange-600 cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-orange-500 px-4 py-2 rounded text-white hover:bg-orange-600"
            >
              Login
            </Link>
          )}

          {/* Mobile Menu Icon */}

          <div
            className="text-2xl cursor-pointer md:hidden"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </div>

        </div>
      </nav>

      {/* SIDEBAR */}

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-500 md:hidden`}
      >

        {/* CLOSE BUTTON */}

        <div className="flex justify-end p-4">
          <button
            className="text-2xl"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* SIDEBAR MENU */}

        <ul className="flex flex-col gap-6 ml-6 text-lg font-medium">

          <Link to="/">
            <li
              className="cursor-pointer hover:text-orange-400"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </li>
          </Link>

          <Link to="/about">
            <li
              className="cursor-pointer hover:text-orange-400"
              onClick={() => setMenuOpen(false)}
            >
              About
            </li>
          </Link>

          <Link to="/blogs">
            <li
              className="cursor-pointer hover:text-orange-400"
              onClick={() => setMenuOpen(false)}
            >
              Blogs
            </li>
          </Link>

          {/* LOGIN / LOGOUT IN SIDEBAR */}

          {log ? (
            <li
              onClick={logOut}
              className="cursor-pointer hover:text-orange-400"
            >
              Logout
            </li>
          ) : (
            <Link to="/login">
              <li
                className="cursor-pointer hover:text-orange-400"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </li>
            </Link>
          )}

        </ul>

      </div>
    </>
  );
};

export default Navbar;