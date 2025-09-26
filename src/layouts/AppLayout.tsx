import NavBar from "@/components/ui/NavBar/NavBar";
import { Outlet, useLocation } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";

const AppLayout = () => {
  const location = useLocation();
  return (
    <SidebarProvider>
      <div className="flex flex-col h-screen w-screen gradient-bg">
        {location.pathname === "/login" ||
        location.pathname === "/signup" ? null : (
          <NavBar />
        )}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
