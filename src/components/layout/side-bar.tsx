import { NavLink } from "react-router-dom";
import { MenuItems } from "../../utils/side-bar-items";
import { useLocation } from "react-router-dom";
import { CheveronDown } from "../../assets/icons";
import { useEffect } from "react";

const Sidebar = () => {
  // const [openOrders, setOpenOrders] = useState(false);
  // const [openManagement, setOpenManagement] = useState(false);

  // <---------- GET CURRENT PAGE FROM URL PARAMS ---------->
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
    <aside className="w-[256px] bg-white h-screen">
      <div className="w-full h-[80px] flex justify-center items-center">
        <img src="/images/logo-full.png" alt="iRaters logo" width={120} />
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
  );
};

export default Sidebar;
