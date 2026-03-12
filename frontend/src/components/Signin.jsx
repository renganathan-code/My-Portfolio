import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import auth from "./config";

const Signup = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleSignup(e) {

    e.preventDefault();

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Signup successful");
        navigate("/login");
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      {/* Signup Card */}

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form
          onSubmit={handleSignup}
          className="flex flex-col gap-4"
        >

          {/* Name */}

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Email */}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Password */}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          {/* Signup Button */}

          <button
            type="submit"
            className="bg-green-500 text-white p-3 rounded hover:bg-green-600 cursor-pointer"
          >
            Sign Up
          </button>

        </form>

        <p className="mt-5 text-center">
          You already have an account?
          <Link className="text-blue-500 ml-1" to="/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Signup;