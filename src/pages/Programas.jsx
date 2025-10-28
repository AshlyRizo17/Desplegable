import "../assets/css/Programas.css";

const programas = [
  { titulo: "ADSO", desc: "Análisis y Desarrollo de Software" },
  { titulo: "REDES DE DATOS", desc: "Infraestructura y Telecomunicaciones" },
  { titulo: "ANIMACIÓN 3D", desc: "Diseño y Producción Audiovisual" },
  { titulo: "LOGÍSTICA", desc: "Gestión Logística y Cadena de Suministro" },
  { titulo: "MERCADEO", desc: "Marketing y Gestión Comercial" },
  { titulo: "SISTEMAS", desc: "Sistemas de Información" },
];

export default function Programas() {
  return (
    <section className="bg-white rounded-2xl p-10 shadow-lg animate-fadeIn">
      {/* Título de la sección en negro */}
      <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">
        Nuestros Programas de Formación
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {programas.map((p) => (
          <div
            key={p.titulo}
            // Fondo claro (para que el texto negro contraste) y texto negro
            className="bg-gradient-to-br from-indigo-100 to-purple-100 text-gray-900 p-6 rounded-xl text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-2">{p.titulo}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}