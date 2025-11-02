import { useEffect, useState } from "react";
import { crearConsulta, obtenerConsultas } from "../services/consultasService";
import { Consulta } from "../types/consulta";

const ConsultasPage = () => {
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });
  const [mensaje, setMensaje] = useState("");

  const cargarConsultas = async () => {
    try {
      const data = await obtenerConsultas();
      setConsultas(data.reverse()); 
    } catch {
      setMensaje("No se pudieron cargar las consultas.");
    }
  };

  useEffect(() => {
    cargarConsultas();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await crearConsulta(formData);
      setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
      setMensaje("✅ Consulta enviada correctamente");
      cargarConsultas();
    } catch {
      setMensaje("❌ Error al enviar la consulta.");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">Consultas</h1>

      {mensaje && (
        <p className="text-center mb-4 text-blue-600 font-semibold">{mensaje}</p>
      )}

      
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 mb-6 border"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="p-2 border rounded"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-2 border rounded"
          />
        </div>

        <input
          name="asunto"
          placeholder="Asunto"
          value={formData.asunto}
          onChange={handleChange}
          required
          className="p-2 border rounded w-full mt-4"
        />

        <textarea
          name="mensaje"
          placeholder="Mensaje"
          value={formData.mensaje}
          onChange={handleChange}
          required
          className="p-2 border rounded w-full mt-4"
          rows={4}
        ></textarea>

        <button
          type="submit"
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-all"
        >
          Enviar Consulta
        </button>
      </form>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {consultas.length > 0 ? (
          consultas.map((c) => (
            <div key={c.id} className="bg-gray-100 p-4 rounded-lg shadow">
              <h3 className="font-semibold text-lg">{c.asunto}</h3>
              <p className="text-sm text-gray-600">
                De: {c.nombre} ({c.email})
              </p>
              <p className="mt-2">{c.mensaje}</p>
              {c.fecha && (
                <p className="text-xs text-gray-400 mt-2">{c.fecha}</p>
              )}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-2">
            No hay consultas registradas.
          </p>
        )}
      </div>
    </div>
  );
};

export default ConsultasPage;
