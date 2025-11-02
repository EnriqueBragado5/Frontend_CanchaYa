import { getDeportes, createDeporte, deleteDeporte } from "../services/deportes.api";
import { Deporte } from "../types/deporte";
import { GenericCrud } from "@/shared/libs/ui/GenericCrud";

export function DeportesListPage() {
  return (
    <GenericCrud<Deporte>
      title="Gestión de Deportes"
      fields={[{ key: "nombre", label: "Nombre" }]}
      getAll={getDeportes}
      create={(data) => createDeporte(data as Omit<Deporte, "id">).then(() => {})}
      remove={deleteDeporte}
    />
  );
}
