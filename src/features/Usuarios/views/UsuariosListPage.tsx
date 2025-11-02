import { getUsuarios, createUsuario, deleteUsuario } from "../services/usuarios.api";
import { Usuario } from "../types/usuario";
import { GenericCrud } from "@/shared/libs/ui/GenericCrud";

export function UsuariosListPage() {
  return (
    <GenericCrud<Usuario>
      title="Gestión de Usuarios"
      fields={[
        { key: "nombre", label: "Nombre" },
        { key: "email", label: "Email", type: "email" },
      ]}
      getAll={getUsuarios}
      create={(data) => createUsuario(data as Omit<Usuario, "id">).then(() => {})}
      remove={deleteUsuario}
    />
  );
}
