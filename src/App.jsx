import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Shoping from "./Components/Shoping";
import Product from "./Components/Product";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Shoping />} />
        <Route path="/details/:id" element={<Product />} />
      </Routes>
    </Router>
  );
}

export default App;
