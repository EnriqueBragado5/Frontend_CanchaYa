import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

interface Field {
  key: string;
  label: string;
  type?: string;
  options?: { value: string | number; label: string }[];
}

interface GenericCrudProps<T> {
  title: string;
  fields: Field[];
  getAll: () => Promise<T[]>;
  create: (data: Partial<T>) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

export function GenericCrud<T extends { id: number }>({
  title,
  fields,
  getAll,
  create,
  remove,
}: GenericCrudProps<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const loadData = async () => {
    const data = await getAll();
    setItems(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async () => {
    for (const field of fields) {
      if (!formData[field.key]) {
        Swal.fire({
          icon: "warning",
          title: "Campo faltante",
          text: `Por favor completá el campo "${field.label}"`,
          confirmButtonColor: "#3b82f6",
        });
        return;
      }
    }

    try {
      await create(formData as unknown as Partial<T>);
      Swal.fire({
        icon: "success",
        title: "Éxito",
        text: `${title} creado correctamente`,
        confirmButtonColor: "#3b82f6",
      });
      setFormData({});
      loadData();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al crear",
        text: String(error),
        confirmButtonColor: "#ef4444",
      });
    }
  };

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: "¿Eliminar registro?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
    });

    if (result.isConfirmed) {
      try {
        await remove(id);
        Swal.fire({
          icon: "success",
          title: "Eliminado",
          text: `${title} eliminado correctamente`,
          confirmButtonColor: "#3b82f6",
        });
        loadData();
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error al eliminar",
          text: String(error),
          confirmButtonColor: "#ef4444",
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h2 className="text-3xl font-bold text-blue-700 flex items-center gap-2">
          ⚽ {title}
        </h2>
        <div className="h-1 w-24 bg-blue-500 rounded mt-2"></div>
      </div>

      
      <div className="flex flex-wrap gap-3 items-center">
        {fields.map((field) =>
          field.type === "select" ? (
            <select
              key={field.key}
              value={formData[field.key] || ""}
              onChange={(e) =>
                setFormData({ ...formData, [field.key]: e.target.value })
              }
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none flex-1 min-w-[180px]"
            >
              <option value="">Seleccionar {field.label}</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              key={field.key}
              type={field.type || "text"}
              placeholder={field.label}
              value={formData[field.key] || ""}
              onChange={(e) =>
                setFormData({ ...formData, [field.key]: e.target.value })
              }
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none flex-1 min-w-[180px]"
            />
          )
        )}

        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Crear
        </button>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold text-blue-700 flex items-center gap-1">
                📁 {String((item as any).nombre || "Registro")}
              </h3>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-red-500 hover:text-red-700 text-xl transition"
                title="Eliminar registro"
              >
                🗑️
              </button>
            </div>

            <div className="text-gray-700 space-y-1 text-sm">
              {fields.map((f) => {
                let value = (item as any)[f.key];
                let displayValue = "-";

                
                if (value === undefined && f.key === "usuarioId") value = (item as any).usuario;
                if (value === undefined && f.key === "canchaId") value = (item as any).cancha;

                
                if (typeof value === "number" && f.options) {
                  const found = f.options.find((opt) => Number(opt.value) === Number(value));
                  displayValue = found ? found.label : `ID ${value}`;
                }
                
                else if (typeof value === "object" && value !== null) {
                  displayValue = value.nombre ?? value.id ?? "-";
                }
                
                else if (value !== undefined && value !== null) {
                  displayValue = String(value);
                }

                
                let icon = "📄";
                if (f.label.toLowerCase().includes("fecha")) icon = "📅";
                else if (f.label.toLowerCase().includes("hora")) icon = "🕓";
                else if (f.label.toLowerCase().includes("usuario")) icon = "👤";
                else if (f.label.toLowerCase().includes("cancha")) icon = "🏟️";

                return (
                  <p key={f.key} className="flex items-center gap-1">
                    <span>{icon}</span>
                    <strong>{f.label}:</strong> {displayValue}
                  </p>
                );
              })}

            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-gray-500 italic text-center mt-6">
          No hay registros cargados todavía.
        </div>
      )}
    </div>
  );
}
