import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getReservas, createReserva, deleteReserva } from "../services/reservas.api";
import { getUsuarios } from "../../Usuarios/services/usuarios.api";
import { getCanchas } from "../../Canchas/services/canchas.api";
import { GenericCrud } from "@/shared/libs/ui/GenericCrud";
import { Reserva } from "../types/reserva";
import { Usuario } from "../../Usuarios/types/usuario";
import { Cancha } from "../../Canchas/types/cancha";

export function ReservasListPage() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [canchas, setCanchas] = useState<Cancha[]>([]);

  
  const cargarDatos = async () => {
    try {
      const [res, users, courts] = await Promise.all([
        getReservas(),
        getUsuarios(),
        getCanchas(),
      ]);
      setReservas(res);
      setUsuarios(users);
      setCanchas(courts);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al cargar datos",
        text: "No se pudieron cargar las reservas o los datos asociados.",
      });
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  
  const handleCreate = async (data: any) => {
    if (!data.fecha || !data.hora || !data.usuarioId || !data.canchaId) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Por favor completá todos los campos antes de continuar.",
      });
      return;
    }

    try {
      await createReserva({
        fecha: String(data.fecha),
        hora: String(data.hora),
        usuarioId: Number(data.usuarioId),
        canchaId: Number(data.canchaId),
      });

      Swal.fire({
        icon: "success",
        title: "Reserva creada",
        text: "La reserva se registró correctamente.",
      });

      const nuevas = await getReservas();
      setReservas(nuevas);

    } catch (error: any) {
      
      if (error.response?.status === 400) {
        Swal.fire({
          icon: "error",
          title: "Cancha ocupada",
          text:
            error.response.data.message ||
            "Ya existe una reserva para esa cancha en esa fecha y hora.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error al crear reserva",
          text: "Ocurrió un problema al intentar registrar la reserva.",
        });
      }
    }
  };

  return (
    <div className="space-y-4">
      <GenericCrud<Reserva>
        title="Gestión de Reservas"
        fields={[
          { key: "fecha", label: "Fecha", type: "date" },
          { key: "hora", label: "Hora", type: "time" },
          {
            key: "usuarioId",
            label: "Usuario",
            type: "select",
            options: usuarios.map((u) => ({ value: u.id, label: u.nombre })),
          },
          {
            key: "canchaId",
            label: "Cancha",
            type: "select",
            options: canchas.map((c) => ({ value: c.id, label: c.nombre })),
          },
        ]}
        getAll={getReservas}
        create={handleCreate}
        remove={deleteReserva}
      />

      
      <div className="p-4 rounded-xl bg-gray-100 shadow-md text-center">
        <p className="font-semibold text-gray-700">
          Total de reservas registradas: <span className="text-blue-600">{reservas.length}</span>
        </p>
      </div>
    </div>
  );
}
