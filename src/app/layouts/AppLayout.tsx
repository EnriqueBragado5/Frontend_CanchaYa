import { Outlet } from "react-router-dom";
import { Navbar } from "@/shared/libs/ui/Navbar";

export default function SidenavLinks() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      
      <aside className="w-64 fixed left-0 top-0 h-full">
        <Navbar />
      </aside>

      
      <main className="flex-1 ml-64 p-8 transition-all duration-300">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
