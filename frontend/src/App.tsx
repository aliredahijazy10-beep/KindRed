import { BrowserRouter , Route, Routes } from "react-router";
import DonorLogin from "./pages/Donor/Login.tsx";
import AdminLogin from "./pages/Admin/Login.tsx";
import DonorSignUp from "./pages/Donor/SignUp.tsx";
import DonorRequests from "./pages/Donor/Requests.tsx";
import AdminRequests from "./pages/Admin/Requests.tsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DonorLogin />} />
        <Route path="/admin_login" element={<AdminLogin />} />
        <Route path="/donor_signup" element={<DonorSignUp />} />
        <Route path="/donor_requests" element={<DonorRequests />} />
        <Route path="/admin_requests" element={<AdminRequests />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
