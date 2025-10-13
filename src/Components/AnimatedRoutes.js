// import './App.css';
import React from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";

//pages
import Home from "../Pages/Home.js";
import About from "../Pages/About.js";
import Clients from "../Pages/Clients.js";
import GetInvolved from "../Pages/GetInvolved.js";
import Resources from "../Pages/Resources.js";

//Components
import { AnimatePresence } from "framer-motion";
import Sponsors from "../Pages/Sponsors.js";

function AnimatedRoutes() {
   const location = useLocation();
   return (
      <AnimatePresence mode="wait">
         <Routes location={location} key={location.pathname}>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/about" element={<About />} />
            <Route exact path="/Clients" element={<Clients />} />
            <Route exact path="/Sponsors" element={<Sponsors />} />
            <Route exact path="/GetInvolved" element={<GetInvolved />} />
            <Route exact path="/Resources" element={<Resources />} />
         </Routes>
      </AnimatePresence>
   );
}

export default AnimatedRoutes;
