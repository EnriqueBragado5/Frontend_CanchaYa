import React, { useEffect, useState } from "react";
import { getReservasPorDia, getCanchasPopulares, getUsuariosActivos, getHistorialReservas } from "@/features/Reservas/services/reservas.api";

export function ReportesPage() {
  const [activeTab, setActiveTab] = useState<"por-dia"|"canchas"|"usuarios"|"historial">("por-dia");
  const [porDia, setPorDia] = useState<any[]>([]);
  const [canchas, setCanchas] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [historial, setHistorial] = useState<any[]>([]);

  useEffect(() => {
    if (activeTab === "por-dia") {
      getReservasPorDia().then(setPorDia).catch(console.error);
    } else if (activeTab === "canchas") {
      getCanchasPopulares(10).then(setCanchas).catch(console.error);
    } else if (activeTab === "usuarios") {
      getUsuariosActivos(10).then(setUsuarios).catch(console.error);
    } else if (activeTab === "historial") {
      getHistorialReservas(0, 50).then(setHistorial).catch(console.error);
    }
  }, [activeTab]);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">📈 Reportes / Historial</h2>

      <div className="flex gap-3 mb-6">
        <button className={`px-4 py-2 rounded ${activeTab==="por-dia" ? 'bg-blue-600 text-white' : 'bg-white border'}`} onClick={() => setActiveTab("por-dia")}>Reservas por día</button>
        <button className={`px-4 py-2 rounded ${activeTab==="canchas" ? 'bg-blue-600 text-white' : 'bg-white border'}`} onClick={() => setActiveTab("canchas")}>Canchas más reservadas</button>
        <button className={`px-4 py-2 rounded ${activeTab==="usuarios" ? 'bg-blue-600 text-white' : 'bg-white border'}`} onClick={() => setActiveTab("usuarios")}>Usuarios activos</button>
        <button className={`px-4 py-2 rounded ${activeTab==="historial" ? 'bg-blue-600 text-white' : 'bg-white border'}`} onClick={() => setActiveTab("historial")}>Historial</button>
      </div>

      {activeTab === "por-dia" && (
        <div>
          <h3 className="font-semibold mb-2">Reservas por día</h3>
          <table className="w-full border">
            <thead className="bg-gray-100"><tr><th className="p-2 border">Fecha</th><th className="p-2 border">Total</th></tr></thead>
            <tbody>
              {porDia.map((r,i) => (
                <tr key={i}>
                  <td className="p-2 border">{r.fecha}</td>
                  <td className="p-2 border">{r.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "canchas" && (
        <div>
          <h3 className="font-semibold mb-2">Canchas más reservadas</h3>
          <ul>
            {canchas.map((c, i) => (
              <li key={i} className="p-3 border rounded mb-2">
                <strong>{c.cancha?.nombre ?? `#${c.canchaId}`}</strong> — reservas: {c.total}
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "usuarios" && (
        <div>
          <h3 className="font-semibold mb-2">Usuarios más activos</h3>
          <ul>
            {usuarios.map((u,i) => (
              <li key={i} className="p-3 border rounded mb-2">
                <strong>{u.usuario?.nombre ?? `#${u.usuarioId}`}</strong> — reservas: {u.total}
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "historial" && (
        <div>
          <h3 className="font-semibold mb-2">Historial</h3>
          <div className="grid gap-3">
            {historial.map(h => (
              <div key={h.id} className="p-3 border rounded">
                <div><strong>Fecha:</strong> {h.fecha} <strong>Hora:</strong> {h.hora}</div>
                <div><strong>Usuario:</strong> {h.usuario?.nombre ?? '-'}</div>
                <div><strong>Cancha:</strong> {h.cancha?.nombre ?? '-'}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
