import { NavLink } from "react-router-dom";
import { MenuItems } from "../../utils/side-bar-items";
// import { ChevronDownIcon } from "@heroicons/react/solid";
import { useLocation } from "react-router-dom";

const Sidebar = () => {
  // const [openOrders, setOpenOrders] = useState(false);
  // const [openManagement, setOpenManagement] = useState(false);

  // <---------- GET CURRENT PAGE FROM URL PARAMS ---------->
  function useLastPathSegment() {
    const { pathname } = useLocation(); // e.g. "/leadership-board"
    const segments = pathname.split("/").filter(Boolean);
    return segments.length ? segments : "";
  }

  const currentPage = useLastPathSegment()[0];
  // const subPage = useLastPathSegment()[1] || null;

  return (
    <aside className="w-[256px] bg-white h-screen">
      <div className="w-full h-[80px] flex justify-center items-center">
        <img src="/images/logo-full.png" alt="iRaters logo" width={120} />
      </div>
      <nav className="flex flex-col space-y-2 pt-10 px-5 text-sm h-[calc(100vh-80px)] overflow-y-auto">
        {MenuItems.map((itms, idx) => (
          <NavLink
            to={itms.href}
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
