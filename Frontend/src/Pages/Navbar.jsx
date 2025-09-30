import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Logo.png"

function Navbar() {
  const [loginUser, setLoginUser] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setLoginUser(user);
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("user");
      setLoginUser("")
    navigate("/");
  };
  const loginHandler =() =>{
    navigate('/login')
  }

  return (
   <nav className="w-full bg-gray-100 shadow-md px-6 py-3 flex justify-between items-center">
  {/* Left: Logo + App Name */}
  <div className="flex items-center space-x-3">
    <img src={logo} alt="Finance Tracker Logo" className="rounded-full  w-15 h-15 shadow-xl" />
    <h1 className="text-xl font-semibold text-gray-800">
      Personal Finance Tracker
    </h1>
  </div>

      <ul className="flex items-center space-x-4">
        {loginUser ?  (
          <>
          <li className="px-4 py-2 bg-gray-300 text-black rounded-lg">
            {loginUser.name}
          </li>
        
        <li>
          <button
            onClick={logoutHandler}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Logout
          </button>
        </li>

    </>
        ):(
          <li>
            <button
              onClick={loginHandler}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Login
            </button>
          </li>

        )}

      </ul>
    </nav>
  );
}

export default Navbar;
