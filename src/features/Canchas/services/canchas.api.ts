import { api } from "@/shared/libs/api";
import { Cancha } from "../types/cancha";

export async function getCanchas(): Promise<Cancha[]> {
  const res = await api.get("/canchas");
  return res.data;
}

export async function createCancha(cancha: Omit<Cancha, "id">): Promise<Cancha> {
  const res = await api.post("/canchas", cancha);
  return res.data;
}

export async function deleteCancha(id: number): Promise<void> {
  await api.delete(`/canchas/${id}`);
}
