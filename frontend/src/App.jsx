import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signin";
import Home from "./components/Home";
import Blogs from "./components/Blogs"
import About from "./components/About";

function App(){

    return(
        <>
        <Navbar/>

        <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/blogs" element={<Blogs />}></Route>
            <Route path="/about" element={<About/>}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/signin" element={<Signup />}></Route>
        </Routes>

        </>
    )
}

export default App;