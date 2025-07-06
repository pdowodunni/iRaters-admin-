import { useAuth } from "../../hooks/useAuth";

const TopBar = () => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 bg-white z-10 flex justify-between items-center px-10 h-[80px]">
      <p className="font-quicksand-bold text-2xl">Leaderboard</p>
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search"
          className="px-4 py-2 border rounded-full w-64 bg-gray-100 focus:outline-none"
        />
        <div className="flex items-center space-x-2">
          <div className="text-right text-sm">
            <p className="font-medium">Olalekan Israel</p>
            <p className="text-gray-500 text-xs">Super Admin</p>
          </div>
          <img
            src="https://i.pravatar.cc/40"
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
