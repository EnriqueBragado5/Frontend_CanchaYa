import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";


import { UsuariosListPage } from "../features/Usuarios/views/UsuariosListPage";
import { CanchasListPage } from "../features/Canchas/views/CanchasListPage";
import { DeportesListPage } from "../features/Deportes/views/DeportesListPage";
import { ReservasListPage } from "../features/Reservas/views/ReservasListPage";
import ConsultasListPage from "../features/Consultas/views/ConsultasListPage";
import { ReportesPage } from "@/features/Reportes/views/ReportesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "usuarios", element: <UsuariosListPage /> },
      { path: "canchas", element: <CanchasListPage /> },
      { path: "deportes", element: <DeportesListPage /> },
      { path: "reservas", element: <ReservasListPage /> },
      { path: "consultas", element: <ConsultasListPage /> },
      { path: "/reportes", element: <ReportesPage /> }

    ],
  },
]);
