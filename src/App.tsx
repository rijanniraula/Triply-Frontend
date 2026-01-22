import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Users/Dashboard/Dashboard";
import { Toaster } from "sonner";
import AuthPage from "./pages/Auth";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
          <Route path="/auth" element={<AuthPage />} />
        <Route path="/" element={<AppLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
