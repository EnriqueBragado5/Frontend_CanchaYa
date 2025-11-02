import { getCanchas, createCancha, deleteCancha } from "../services/canchas.api";
import { Cancha } from "../types/cancha";
import { GenericCrud } from "@/shared/libs/ui/GenericCrud";

export function CanchasListPage() {
  return (
    <GenericCrud<Cancha>
      title="Gestión de Canchas"
      fields={[
        { key: "nombre", label: "Nombre" },
        { key: "ubicacion", label: "Ubicación" },
      ]}
      getAll={getCanchas}
      create={(data) => createCancha(data as Omit<Cancha, "id">).then(() => {})}
      remove={deleteCancha}
    />
  );
}
