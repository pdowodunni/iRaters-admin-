import { useLocation } from "react-router-dom";
import { Notification, Refresh, Search, User } from "../../assets/icons";
import { Menu as MenuIcon } from "lucide-react"; 
import React from "react";

import { useAuth } from "../../hooks/useAuth";
import NotificationsPanel, {
  type NotificationItem,
} from "../notification-panel";
import { useState } from "react";

interface TopBarProps {
  onMenuClick?: () => void;
}
const TopBar = ({ onMenuClick }: TopBarProps) => {
  const { user } = useAuth();

  const [openNotif, setOpenNotif] = useState(false);

  const mock: Record<"Today" | "Yesterday", NotificationItem[]> = {
    Today: [
      {
        id: "1",
        title: "New Order Received",
        message: "Order #4739 just been placed. Review and assign.",
        timestamp: "2025-02-13T10:45:00",
      },
      {
        id: "2",
        title: "New User Registered",
        message: "Order a new user, Amara O. signed up 2 minutes ago.",
        timestamp: "2025-02-13T10:42:00",
      },
      {
        id: "3",
        title: "Payment Failed",
        message: "Transaction attempt by Chukwu E. failed due to card error.",
        timestamp: "2025-02-13T10:40:00",
      },
    ],
    Yesterday: [
      {
        id: "4",
        title: "System Update Available",
        message: "New security patch available. Schedule downtime?",
        timestamp: "2025-02-12T16:00:00",
      },
      {
        id: "5",
        title: "New Order Received",
        message: "Order #4739 just been placed. Review and assign.",
        timestamp: "2025-02-12T14:30:00",
      },
      {
        id: "6",
        title: "Support Ticket Assigned",
        message: "Ticket #2103 has been assigned to John I.",
        timestamp: "2025-02-12T12:15:00",
      },
    ],
  };

  function useLastPathSegment() {
    const { pathname } = useLocation();
    const segments = pathname.split("/").filter(Boolean);
    return segments.length ? segments : "";
  }

  let currentPage = useLastPathSegment()[0];
  const subPage = useLastPathSegment()[1] || "";

  if (!currentPage) currentPage = "dashboard";

  if (currentPage)
    if (currentPage.toLocaleLowerCase() === "activity-tracker")
      currentPage = "Activity Tracker";

  return (
    <header className="sticky top-0 bg-white z-10 flex justify-between items-center px-3 md:px-10 h-[80px]">
      <span>
        {/* mobile hamburger */}
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden mr-2 p-2 rounded hover:bg-gray-100"
          aria-label="Open navigation"
        >
          <MenuIcon size={20} />
        </button>
      </span>
      <span className="flex gap-2 items-end mr-2">
        <p className="font-quicksand-bold text-xl sm:text-2xl capitalize">{currentPage}</p>
        {subPage && <p className="font-quicksand-medium text-[15px] -translate-y-1 capitalize text-[#727272 ]">/ {subPage}</p>}
      </span>
      <div className="flex items-center space-x-2 xl:space-x-8">
        <div className="w-[250px] xl:w-[350px] h-[48px] relative hidden lg:block">
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <Search />
          </span>
          <input
            type="text"
            placeholder="Search"
            className="ps-10 pe-5 font-quicksand-Semibold rounded-full w-full h-full bg-[#EEF1FF] focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 xl:space-x-3">
          <div className="hidden lg:flex justify-center items-center w-[48px] aspect-square bg-[#EEF1FF] rounded-full">
            <Refresh />
          </div>
          <div
            className="relative flex justify-center items-center w-12 h-12 bg-[#EEF1FF] rounded-full cursor-pointer"
            onClick={() => setOpenNotif((o) => !o)}
          >
            <Notification />
            {openNotif && (
              <div onClick={(e) => e.stopPropagation()}>
                <NotificationsPanel
                  notifications={mock}
                  onClose={() => setOpenNotif(false)}
                />
              </div>
            )}
          </div>
          {/* <div
            className="relative flex justify-center items-center w-12 h-12 bg-[#EEF1FF] rounded-full cursor-pointer"
            onClick={() => setOpenNotif((o) => !o)}
          >
            <Notification />
            {openNotif && (
              <NotificationsPanel
                notifications={mock}
                onClose={() => setOpenNotif(false)}
              />
            )}
          </div> */}

          {/* USER DETAILS CONTAINER */}
          <div className="text-left text-sm hidden sm:flex flex-col gap-0">
            <p className="font-quicksand-Semibold text-[16px]">{user?.name}</p>
            <p className="text-[#4F4F4F] font-light text-xs">{user?.role}</p>
          </div>

          {/* PROFILE IMAGE CONTAINER */}
          <div className="flex justify-center items-center w-[48px] aspect-square bg-[#EEF1FF] rounded-full">
            <User />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;

// // src/components/TopBar.tsx
// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import { Notification, Refresh, Search } from "../../assets/icons";
// import { useAuth } from "../../hooks/useAuth";
// import NotificationsPanel, { NotificationItem } from "../notification-panel";

// export default function TopBar() {
//   const { user } = useAuth();
//   const [openNotif, setOpenNotif] = useState(false);

//   // mock notifications
//   const mock: Record<"Today" | "Yesterday", NotificationItem[]> = {
//     Today: [
//       {
//         id: "1",
//         title: "New Order Received",
//         message: "Order #4739 just been placed. Review and assign.",
//         timestamp: "2025-02-13T10:45:00",
//       },
//       {
//         id: "2",
//         title: "New User Registered",
//         message: "Order a new user, Amara O. signed up 2 minutes ago.",
//         timestamp: "2025-02-13T10:42:00",
//       },
//       {
//         id: "3",
//         title: "Payment Failed",
//         message: "Transaction attempt by Chukwu E. failed due to card error.",
//         timestamp: "2025-02-13T10:40:00",
//       },
//     ],
//     Yesterday: [
//       {
//         id: "4",
//         title: "System Update Available",
//         message: "New security patch available. Schedule downtime?",
//         timestamp: "2025-02-12T16:00:00",
//       },
//       {
//         id: "5",
//         title: "New Order Received",
//         message: "Order #4739 just been placed. Review and assign.",
//         timestamp: "2025-02-12T14:30:00",
//       },
//       {
//         id: "6",
//         title: "Support Ticket Assigned",
//         message: "Ticket #2103 has been assigned to John I.",
//         timestamp: "2025-02-12T12:15:00",
//       },
//     ],
//   };

//   function useLastPathSegment() {
//     const { pathname } = useLocation();
//     const segments = pathname.split("/").filter(Boolean);
//     return segments.length ? segments : [""];
//   }
//   let currentPage = useLastPathSegment()[0] || "dashboard";
//   if (currentPage.toLowerCase() === "activity-tracker")
//     currentPage = "Activity Tracker";

//   return (
//     <header className="sticky top-0 bg-white z-10 flex justify-between items-center px-10 h-[80px]">
//       <h1 className="font-quicksand-bold text-2xl capitalize">{currentPage}</h1>
//       <div className="flex items-center space-x-8 relative">
//         {/* search, refresh omitted for brevity */}

//         <div
//           className="relative flex justify-center items-center w-12 h-12 bg-[#EEF1FF] rounded-full cursor-pointer"
//           onClick={() => setOpenNotif((o) => !o)}
//         >
//           <Notification />
//           {openNotif && (
//             <NotificationsPanel
//               notifications={mock}
//               onClose={() => setOpenNotif(false)}
//             />
//           )}
//         </div>

//         <div className="text-left text-sm flex flex-col gap-0">
//           <p className="font-quicksand-Semibold text-[16px]">{user?.name}</p>
//           <p className="text-[#4F4F4F] font-light text-xs">{user?.role}</p>
//         </div>
//         <img
//           src="https://i.pravatar.cc/40"
//           alt="Profile"
//           className="w-10 h-10 rounded-full"
//         />
//       </div>
//     </header>
//   );
// }
