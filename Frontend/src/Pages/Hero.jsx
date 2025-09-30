import React from 'react'
import image from "../assets/image1.jpg"
import { useNavigate } from 'react-router-dom'
function Hero() {
const navigate = useNavigate();

const LoginHandler =() =>{
    navigate('/login')

}

  return (
  <div className="w-full flex flex-col md:flex-row items-center justify-between mt-6 px-10">
        
        {/* Left Side Text */}
        <div className="md:w-1/2 text-left">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Manage Your Finances Smarter
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Track your income, expenses, and savings all in one place. 
            Stay on top of your budget and achieve your financial goals.
          </p>
          <button onClick={LoginHandler} className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            Get Started
          </button>
        </div>

        {/* Right Side Image */}
        <div className="md:w-1/2  flex justify-center mt-6 md:mt-0">
          <img 
            src={image} 
            alt="Finance Tracker" 
            className="w-100% h-auto  rounded-lg shadow-lg"
          />
        </div>
      </div>

  )
}

export default Hero