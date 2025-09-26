import { Link } from "react-router-dom";
import { Button } from "../button";

const NavBar = () => {
  return (
    <div className="bg-white shadow-lg  py-4 px-6 w-[90vw] mx-auto my-4 rounded-full flex justify-between items-center">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="logo" className="w-10 h-10" />
        <Link to="/">
          <h1 className="text-2xl font-bold">Triply</h1>
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/login">
          <Button size="sm" className="gradient-emerald">
            Get Started
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NavBar;
