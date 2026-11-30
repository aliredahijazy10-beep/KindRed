import { BrowserRouter , Route, Routes } from "react-router";
import DonorLogin from "./pages/Donor/Login.tsx";
import AdminLogin from "./pages/Admin/Login.tsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DonorLogin />} />
        <Route path="/admin_login" element={<AdminLogin />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
