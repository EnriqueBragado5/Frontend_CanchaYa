import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "@/shared/libs/ui/Navbar";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function SidenavLinks() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-blue-700 to-blue-500 text-white shadow-xl transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-64"} 
        md:translate-x-0`}
      >
        <Navbar />
      </aside>

      
      <main className="flex-1 md:ml-64 p-6 transition-all duration-300">
        
        <button
          className="md:hidden mb-4 p-2 text-blue-600 bg-white rounded-md shadow hover:bg-blue-50 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <div className="bg-white rounded-2xl shadow-md p-6 min-h-[80vh]">
          <Outlet />
        </div>
      </main>

      
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
}
