import { api } from "@/shared/libs/api";
import { Consulta } from "../types/consulta";

export async function getConsultas(): Promise<Consulta[]> {
  const res = await api.get("/consultas");
  return res.data;
}
