import React, { useState } from "react";
import Header from "./pages/Header";
import Navbar from "./pages/Navbar";
import Inicio from "./pages/Inicio";
import Programas from "./pages/Programas";
import Contacto from "./pages/Contacto";

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 to-purple-600 text-gray-800 font-sans">
      <div className="max-w-6xl mx-auto p-6">
        <Header />
        <Navbar active={activeSection} setActive={setActiveSection} />

        <div className="mt-6">
          {activeSection === "inicio" && <Inicio />}
          {activeSection === "programas" && <Programas />}
          {activeSection === "contacto" && <Contacto />}
        </div>
      </div>
    </div>
  );
}
