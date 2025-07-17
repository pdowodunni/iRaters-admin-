import { Outlet } from "react-router-dom";
import { GradientBackground } from "../assets/icons";

const AuthLayout = () => {
  return (
    <div className="flex items-center justify-center max-w-[100vw] overflow-x-hidden w-full h-screen bg-primary-2">
      {/* GRADIENT BACKGROUND */}
      <div className="absolute hidden md:block top-0 left-0 w-full h-full z-[1]">
        <div className="w-fit h-fit absolute top-0 right-0">
          <GradientBackground />
        </div>
        <div className="w-fit h-fit absolute bottom-0 left-0 rotate-180">
          <GradientBackground />
        </div>
      </div>

      <main className="flex justify-centerxl:grid xl:grid-cols-2 w-full max-w-[1280px] z-2">
        <div className="w-full flex justify-center items-center px-2">
          <Outlet />
        </div>
        <div className="w-full h-full hidden xl:flex items-center justify-center">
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
