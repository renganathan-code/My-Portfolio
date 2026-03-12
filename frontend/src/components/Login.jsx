import { useState } from "react";
import { Link } from "react-router-dom";
import { useEffect } from "react"
import auth from "./config"
import { useNavigate } from "react-router-dom"
import { signInWithEmailAndPassword } from "firebase/auth"

const Login = () => {

  const [username,setUsername] = useState("")
    const [password,setPassword] =useState("")
    
    const navigate = useNavigate()

    useEffect(() => {
        window.scrollTo(0, 0);

        auth.onAuthStateChanged(function(user){
        if (user) {
          navigate("/")
        }
    })
    }, []);

    function handleLogin()
    {
        signInWithEmailAndPassword(auth,username,password).then(()=>{
            alert("login successfull");
            navigate("/")
        }).catch(()=>{
            alert("login Failed,user not found");
        })
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      {/* Login Card */}
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <div className="flex flex-col gap-4">

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
          >
            Login
          </button>

        </div>

        <p className="mt-5">You don't have an account?<Link className="text-blue-500" to={"/signin"}> Signin</Link></p>

      </div>
    </div>
  );
};

export default Login;