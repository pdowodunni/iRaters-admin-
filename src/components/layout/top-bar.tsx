import { useLocation } from "react-router-dom";
import { Refresh, Search } from "../../assets/icons";
import { useAuth } from "../../hooks/useAuth";
import { MenuItems } from "../../utils/side-bar-items";

const TopBar = () => {
  const { user } = useAuth();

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
    <header className="sticky top-0 bg-white z-10 flex justify-between items-center px-10 h-[80px]">
      <span>
        <p className="font-quicksand-bold text-2xl capitalize">{currentPage}</p>
      </span>
      <div className="flex items-center space-x-8">
        <div className="w-[350px] h-[48px] relative">
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <Search />
          </span>
          <input
            type="text"
            placeholder="Search"
            className="ps-10 pe-5 font-quicksand-Semibold rounded-full w-full h-full bg-[#EEF1FF] focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex justify-center items-center w-[48px] aspect-square bg-[#EEF1FF] rounded-full">
            <Refresh />
          </div>

          {/* USER DETAILS CONTAINER */}
          <div className="text-left text-sm flex flex-col gap-0">
            <p className="font-quicksand-Semibold text-[16px]">{user?.name}</p>
            <p className="text-[#4F4F4F] font-light text-xs">{user?.role}</p>
          </div>

          {/* PROFILE IMAGE CONTAINER */}
          <div>
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
