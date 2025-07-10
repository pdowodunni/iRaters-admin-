import { Outlet } from "react-router-dom";
import { GradientBackground } from "../assets/icons";

const AuthLayout = () => {
  return (
    <div className="flex items-center justify-center w-full h-screen bg-primary-2">
      {/* GRADIENT BACKGROUND */}
      <div className="absolute top-0 left-0 w-full h-full z-[1]">
        <div className="w-fit h-fit absolute top-0 right-0">
          <GradientBackground />
        </div>
        <div className="w-fit h-fit absolute bottom-0 left-0 rotate-180">
          <GradientBackground />
        </div>
      </div>

      <main className="grid grid-cols-2 max-s-[1280px] z-2">
        <div>
          <Outlet />
        </div>
        <div className="w-full h-full flex items-center justify-center">
          <img
            src="/images/logo.png"
            alt="IRATERS"
            className="w-[75%] aspect-square"
          />
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
