import React from "react";
import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import bgImage from "../assets/bgimage.jpg"

function Register() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const values = {
        name,
        email,
        password,
      };

      const res = await axios.post("/api/v1/user/register", values);
      console.log(res.data);
      toast.success("User registered successfully!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Invalid email or password");
    }
  };

  // prevent user for register 

   useEffect(() => {
   if(localStorage.getItem('user')){
    navigate('/')
   }
   
   }, [navigate])
   


  return (

    <div>
      <div
  className="min-h-screen mt-3 flex items-center justify-center bg-cover bg-center"
  style={{ backgroundImage: `url(${bgImage})` }}
>
       <div className="flex min-h-full flex-1 flex-col justify-center px-8 py-10 lg:px-8 max-w-lg mx-auto my-3.5 bg-gray-100 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">
          Welcome to Finance tracker
        </h1>
        <form
          action="#"
          onSubmit={submitHandler}
          className="w-full flex flex-col gap-4"
        >
          <div className="flex items-start flex-col justify-start">
            <label
              htmlFor="firstName"
              className="text-sm text-gray-700 mr-2 font-medium"
            >
              Name:
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              required
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 text-gray-900 bg-white py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-start flex-col justify-start">
            <label
              htmlFor="email"
              className="text-sm text-gray-900 mr-2 font-medium"
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="w-full px-3 bg-white text-gray-700 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-start flex-col justify-start">
            <label
              htmlFor="password"
              className="text-sm text-gray-700 mr-2 font-medium"
            >
              Password:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              minLength="3"
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 text-gray-700 bg-white py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          {/* {error && <p style={{ color: "red" }}>{error}</p>} */}

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md shadow-sm"
          >
            Register
          </button>

          <div className="mt-4 text-center">
            <span className="text-sm text-gray-500">
              Already have an account?{" "}
            </span>
            <a href="/Login" className="text-blue-500 hover:text-blue-600">
              {" "}
              Login{" "}
            </a>
          </div>
        </form>
      </div>
      </div>
    </div>
  );
}

export default Register;
