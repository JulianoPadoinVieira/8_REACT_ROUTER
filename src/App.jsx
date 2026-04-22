import { useState } from "react";
import "./App.css";

// 105(1) - config react router
import { BrowserRouter, Routes, Route } from "react-router-dom";

//pages
import Home from "./pages/Home";
import About from "./pages/About";

// components
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      {/* <section id="center"> */}
      <section>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </BrowserRouter>
      </section>
    </>
  );
}

export default App;
