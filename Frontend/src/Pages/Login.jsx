import React, { useEffect, useState } from 'react'
import Register from './Register';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import bgImage from "../assets/bgimage.jpg"


function Login() {
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const navigate = useNavigate();

 const handleSubmit = async(e) => {
  e.preventDefault();

try {
  const values = {email,password};

  const res = await axios.post('/api/v1/user/login', values)
  toast.success('Login success')
    localStorage.setItem(
        "user",
        JSON.stringify({ ...res.data.user, token: res.data.token })
      );
  
   navigate('/dasboard')

   } catch (error) {
  toast.error('something went wrong')
  
}
  
 };

 // prevent for user login

 useEffect(() => {
 if(localStorage.getItem('user')){
  navigate('/')
 }
 
 }, [navigate])
 

  return (
    <>
     <div
      className="min-h-screen mt-3 flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})`, 
    
    }}
    >
      <div className="flex min-h-full flex-1 flex-col justify-center px-8 py-10 lg:px-8 max-w-lg mx-auto my-3.5 bg-gray-100 rounded-lg shadow-md">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-0 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Login in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm ">
          <form
            action="#"
            onSubmit={handleSubmit}
            method="POST"
            className="space-y-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Email address
                </label>
              </div>
              <div className="mt-2 ">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Password
                </label>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  minLength="3"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Login in
              </button>
            </div>

            <div className="mt-4 text-center">
              <span className="text-sm text-gray-500">
                Don’t have an account?{" "}
              </span>
              <a href="/Register" className="text-blue-500 hover:text-blue-600">
                {" "}
                Register{" "}
              </a>
            </div>
          </form>
        </div>
      </div>
      </div>
    </>
  )
}

export default Login