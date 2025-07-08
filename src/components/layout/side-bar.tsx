import { NavLink } from "react-router-dom";
import { useState } from "react";
import { MenuItems } from "../../utils/side-bar-items";
// import { ChevronDownIcon } from "@heroicons/react/solid";
import { useLocation } from "react-router-dom";

const Sidebar = () => {
  const [openOrders, setOpenOrders] = useState(false);
  const [openManagement, setOpenManagement] = useState(false);

  // <---------- GET CURRENT PAGE FROM URL PARAMS ---------->
  function useLastPathSegment() {
    const { pathname } = useLocation(); // e.g. "/leadership-board"
    const segments = pathname.split("/").filter(Boolean);
    return segments.length ? segments : "";
  }

  const currentPage = useLastPathSegment()[0];
  const subPage = useLastPathSegment()[1] || null;

  const menuItem =
    "flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded transition";

  return (
    <aside className="w-[256px] bg-white h-screen">
      <div className="w-full h-[80px] flex justify-center items-center">
        <img src="/images/logo-full.png" alt="iRaters logo" width={120} />
      </div>
      <nav className="flex flex-col space-y-2 pt-10 px-5 text-sm h-[calc(100vh-80px)] overflow-y-auto">
        {MenuItems.map((itms, idx) => (
          <NavLink
            to={"/"}
            key={idx}
            className={` ${
              currentPage.toLocaleLowerCase() === itms.name.toLowerCase()
                ? "bg-primary text-white"
                : "text-text-dark"
            } px-4 py-2.5 rounded-md flex gap-2 items-center`}
          >
            <span>
              <itms.icon color="currentColor" />
            </span>
            <p className="font-quicksand-Semibold text-[16px]">{itms.name}</p>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

// <nav className="flex flex-col space-y-1 px-4 text-sm">
//   <NavLink
//     to="/dashboard/leaderboard"
//     className={({ isActive }) =>
//       `${menuItem} ${
//         isActive ? "bg-blue-100 text-blue-600 font-semibold" : ""
//       }`
//     }
//   >
//     👑 Leaderboard
//   </NavLink>

//   <div>
//     <button
//       onClick={() => setOpenOrders(!openOrders)}
//       className={`${menuItem} w-full justify-between`}
//     >
//       <span className="flex items-center space-x-2">
//         👜 <span>Orders</span>
//       </span>
//       {/* <ChevronDownIcon
//         className={`w-4 h-4 transition-transform ${openOrders ? "rotate-180" : ""}`}
//       /> */}
//     </button>
//     <div
//       className={`overflow-hidden transition-all ${
//         openOrders ? "max-h-40" : "max-h-0"
//       }`}
//     >
//       <NavLink to="/dashboard/orders/all" className={`${menuItem} ml-6`}>
//         All Orders
//       </NavLink>
//       <NavLink
//         to="/dashboard/orders/pending"
//         className={`${menuItem} ml-6`}
//       >
//         Pending
//       </NavLink>
//     </div>
//   </div>

//   <div>
//     <button
//       onClick={() => setOpenManagement(!openManagement)}
//       className={`${menuItem} w-full justify-between`}
//     >
//       <span className="flex items-center space-x-2">
//         ⚙️ <span>Management</span>
//       </span>
//       {/* <ChevronDownIcon
//         className={`w-4 h-4 transition-transform ${openManagement ? "rotate-180" : ""}`}
//       /> */}
//     </button>
//     <div
//       className={`overflow-hidden transition-all ${
//         openManagement ? "max-h-40" : "max-h-0"
//       }`}
//     >
//       <NavLink to="/dashboard/users" className={`${menuItem} ml-6`}>
//         Users
//       </NavLink>
//       <NavLink to="/dashboard/roles" className={`${menuItem} ml-6`}>
//         Roles
//       </NavLink>
//     </div>
//   </div>

//   <NavLink to="/dashboard/system" className={menuItem}>
//     🖥 System
//   </NavLink>
//   <NavLink to="/dashboard/reports" className={menuItem}>
//     📊 Reports
//   </NavLink>
// </nav>
