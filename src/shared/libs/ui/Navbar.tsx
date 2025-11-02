import { NavLink } from "react-router-dom";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";

export function Navbar() {
  const navItems = [
    { path: "/usuarios", label: "Usuarios", icon: <PeopleAltOutlinedIcon fontSize="small" /> },
    { path: "/canchas", label: "Canchas", icon: <PlaceOutlinedIcon fontSize="small" /> },
    { path: "/deportes", label: "Deportes", icon: <SportsSoccerIcon fontSize="small" /> },
    { path: "/reservas", label: "Reservas", icon: <CalendarMonthOutlinedIcon fontSize="small" /> },
    { path: "/consultas", label: "Consultas", icon: <MailOutlineOutlinedIcon fontSize="small" /> },
     { path: "/reportes", label: "Reportes", icon: <MailOutlineOutlinedIcon fontSize="small" /> },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-blue-700 to-blue-500 text-white shadow-xl flex flex-col">
      <div className="text-2xl font-bold tracking-wide px-6 py-6 border-b border-blue-400 flex items-center gap-2">
        ⚽ <span>Cancha YA</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                isActive
                  ? "bg-blue-400 text-white shadow-md"
                  : "hover:bg-blue-600 hover:text-white text-blue-100"
              }`
            }
          >
            {icon}
            <span className="text-sm font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      <footer className="px-6 py-3 text-xs text-blue-200 border-t border-blue-400 text-center">
        © 2025 UTN Rafaela
      </footer>
    </aside>
  );
}
