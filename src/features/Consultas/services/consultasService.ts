import { api } from "@/shared/libs/api";



export async function obtenerConsultas() {
  const res = await api.get("/consultas");
  return res.data;
}


export async function crearConsulta(consulta: {
  nombre: string;
  email: string;
  mensaje: string;
}) {
  const res = await api.post("/consultas", consulta);
  return res.data;
}
