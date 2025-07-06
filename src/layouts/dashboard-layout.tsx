import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/side-bar";
import TopBar from "../components/layout/top-bar";

const DashboardLayout = () => {
  return (
    <div className="max-h-screen overflow-y-hidden w-full grid grid-cols-[256px_1fr]">
      <Sidebar />
      <div className="w-full bg-[#D5D5D5]">
        <TopBar />
        <main className="flex-1 p-10 bg-gray-100 w-full h-[calc(100vh-80px)] overflow-y-scroll">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
