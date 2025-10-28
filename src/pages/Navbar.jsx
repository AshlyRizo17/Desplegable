import "../assets/css/Navbar.css";
export default function Navbar({ active, setActive }) {
  const buttons = [
    { id: "inicio", label: "INICIO" },
    { id: "programas", label: "PROGRAMAS" },
    { id: "contacto", label: "CONTACTO" },
  ];

  return (
    <nav className="bg-white rounded-2xl p-5 mb-6 shadow-lg flex flex-wrap justify-center gap-4">
      {buttons.map((btn) => (
        <button
          key={btn.id}
          onClick={() => setActive(btn.id)}
          className={`px-8 py-3 rounded-full text-lg font-medium text-white transition-all duration-300 shadow-md 
            ${
              active === btn.id
                ? "bg-gradient-to-r from-pink-400 to-red-400"
                : "bg-gradient-to-r from-indigo-400 to-purple-500 hover:from-indigo-500 hover:to-purple-600"
            }`}
        >
          {btn.label}
        </button>
      ))}
    </nav>
  );
}
