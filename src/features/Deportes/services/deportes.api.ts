import { api } from "@/shared/libs/api";
import { Deporte } from "../types/deporte";

export async function getDeportes(): Promise<Deporte[]> {
  const res = await api.get("/deportes");
  return res.data;
}

export async function createDeporte(deporte: Omit<Deporte, "id">): Promise<Deporte> {
  const res = await api.post("/deportes", deporte);
  return res.data;
}

export async function deleteDeporte(id: number): Promise<void> {
  await api.delete(`/deportes/${id}`);
}
