import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { CheveronDown } from "../../assets/icons";
import { MenuItems } from "../../utils/side-bar-items";
import { PanelLeftClose } from "lucide-react";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Mobile slide-in nav (left). Width 256px to match desktop.
 * Overlay click closes.
 */
export default function MobileSidebar({ open, onClose }: MobileSidebarProps) {
//   const { pathname } = useLocation();
//   const segments = pathname.split("/").filter(Boolean);
//   const currentPage = segments[0]?.toLowerCase() ?? "dashboard";
//   const subPage = segments[1]?.toLowerCase() ?? "";

//   // track expanded groups
//   const [expanded, setExpanded] = useState<Record<string, boolean>>({});

//   const toggleGroup = (name: string) =>
//     setExpanded((s) => ({ ...s, [name]: !s[name] }));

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
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-200 z-40 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[256px] bg-white shadow-xl transform transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } flex flex-col`}
      >
        <div className="w-full h-[80px] flex justify-between items-center px-4 border-b">
          <img src="/images/logo-full.png" alt="iRaters logo" width={120} />
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="p-2 rounded hover:bg-gray-100"
          >
            <PanelLeftClose />
          </button>
        </div>

     <nav className="flex flex-col space-y-2 pt-10 px-5 text-sm h-[calc(100vh-80px)] overflow-y-auto">
        {MenuItems.map((itms, idx) => (
          <div key={idx}>
            <NavLink
              to={itms.href}
              className={` ${
                currentPage.toLocaleLowerCase() === itms.name.toLowerCase()
                  ? "bg-primary text-white"
                  : "text-text-dark"
              } px-4 py-2.5 rounded-md flex gap-3 items-center relative`}
            >
              <span>
                <itms.icon color="currentColor" />
              </span>
              <p className="font-quicksand-Semibold text-[16px]">{itms.name}</p>
              {itms.hasDropDown && (
                <span className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <CheveronDown color="currentColor" />
                </span>
              )}
            </NavLink>

            {/* DROPDOWN */}
            <div className="pl-6 pt-2 ">
              {itms.hasDropDown &&
              currentPage.toLocaleLowerCase() === itms.name.toLowerCase() ? (
                <div className="">
                  {itms.hasDropDown.map((subItem, subIdx) => (
                    <NavLink
                      key={subIdx}
                      to={subItem.href}
                      className={`border-l-3 ${
                        subPage.toLocaleLowerCase() ===
                        subItem.name.toLowerCase()
                          ? "border-primary-2"
                          : "border-[#80808066]"
                      }  px-4 py-0 text-text-dark flex justify-center`}
                    >
                      <div
                        className={`py-2.5 w-[120px] ${
                          subPage.toLocaleLowerCase() ===
                          subItem.name.toLowerCase()
                            ? "bg-primary text-white"
                            : ""
                        } flex items-center justify-center rounded-full text-text-dark font-quicksand-bold`}
                      >
                        {subItem.name}
                      </div>
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </nav>
      </aside>
    </>
  );
}
