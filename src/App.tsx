import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Bikes from "./pages/Bikes";
import Mountain from "./pages/Mountain";
import Gravel from "./pages/Gravel";
import Road from "./pages/Road";
import Hybrid from "./pages/Hybrid";
import City from "./pages/City";
import EBikes from "./pages/EBikes";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      <Navbar />

      <main className="flex-1 pt-24">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/bikes" element={<Bikes />} />

          <Route path="/bikes/mountain" element={<Mountain />} />

          <Route path="/bikes/gravel" element={<Gravel />} />

          <Route path="/bikes/road" element={<Road />} />

          <Route path="/bikes/hybrid" element={<Hybrid />} />

          <Route path="/bikes/city" element={<City />} />

          <Route path="/bikes/e-bikes" element={<EBikes />} />

          <Route path="/services" element={<Services />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

      </main>

      <Footer />

    </div>
  );
} 