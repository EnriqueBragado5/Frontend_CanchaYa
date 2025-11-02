import { api } from "@/shared/libs/api";
import { Usuario } from "../types/usuario";

export async function getUsuarios(): Promise<Usuario[]> {
  const res = await api.get("/usuarios");
  return res.data;
}

export async function createUsuario(usuario: Omit<Usuario, "id">): Promise<Usuario> {
  const res = await api.post("/usuarios", usuario);
  return res.data;
}

export async function deleteUsuario(id: number): Promise<void> {
  await api.delete(`/usuarios/${id}`);
}
