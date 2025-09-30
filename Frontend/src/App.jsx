import { useState } from "react";
import "./App.css";
import { Route, Routes, RouterProvider, useNavigate } from "react-router-dom";
import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Navbar from "./Pages/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Hero from "./Pages/Hero";
import Footer from "./Pages/Footer";

function App() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route
          path="/dasboard"
          element={
            <ProtectedRoutes>
              <Home />
            </ProtectedRoutes>
          }
        />

        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  );
}

export function ProtectedRoutes(props) {
  // const navigate = useNavigate();
  if (localStorage.getItem("user")) {
    return props.children;
  } else {
    return <Navigate to="/" replace />;
  }
}

export default App;
