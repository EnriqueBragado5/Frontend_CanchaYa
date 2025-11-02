import { api } from "@/shared/libs/api";
import { Reserva } from "../types/reserva";
import axios from "axios";

const base = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const getReservasPorDia = (from?: string, to?: string) =>
  axios.get(`${base}/reservas/reportes/por-dia`, { params: { from, to } }).then(r => r.data);

export const getCanchasPopulares = (limit = 10, from?: string, to?: string) =>
  axios.get(`${base}/reservas/reportes/canchas-populares`, { params: { limit, from, to } }).then(r => r.data);

export const getUsuariosActivos = (limit = 10, from?: string, to?: string) =>
  axios.get(`${base}/reservas/reportes/usuarios-activos`, { params: { limit, from, to } }).then(r => r.data);

export const getHistorialReservas = (skip = 0, take = 50, from?: string, to?: string) =>
  axios.get(`${base}/reservas/reportes/historial`, { params: { skip, take, from, to } }).then(r => r.data);

interface CreateReservaDto {
  fecha: string;
  hora: string;
  usuarioId: number;
  canchaId: number;
}

export async function getReservas(): Promise<Reserva[]> {
  const res = await api.get<Reserva[]>("/reservas");
  return res.data;
}

export async function createReserva(payload: CreateReservaDto): Promise<Reserva> {
  const res = await api.post<Reserva>("/reservas", payload);
  return res.data;
}

export async function deleteReserva(id: number): Promise<void> {
  await api.delete(`/reservas/${id}`);
}
