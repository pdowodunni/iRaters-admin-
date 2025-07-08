import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/side-bar";
import TopBar from "../components/layout/top-bar";

const DashboardLayout = () => {
  return (
    <div className="max-h-screen overflow-y-hidden w-full grid grid-cols-[256px_1fr] max-w-[100vw] overflow-x-hidden">
      <Sidebar />
      <div className="bg-[#F4F6FA] overflow-x-auto">
        <TopBar />
        <main className="p-10 h-[calc(100vh-80px)] max-w-[1240px] m-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
