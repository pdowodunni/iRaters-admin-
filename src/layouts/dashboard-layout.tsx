import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/side-bar";
import TopBar from "../components/layout/top-bar";
import { useState } from "react";
import MobileSidebar from "../components/layout/mobile-sidebar";

const DashboardLayout = () => {

  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="max-h-[100svh] overflow-y-hidden w-full grid md:grid-cols-[256px_1fr] max-w-[100vw] overflow-x-hidden">
      <Sidebar />
      <div className="bg-[#F4F6FA] overflow-x-auto">
        <TopBar onMenuClick={() => setMobileOpen(true)}/>
        <main className="p-3 md:p-10 h-[calc(100vh-80px)] max-w-[1280px] m-auto">
          <Outlet />
        </main>
      </div>
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </div>
  );
};

export default DashboardLayout;
