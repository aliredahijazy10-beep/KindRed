import { BrowserRouter, Route, Routes } from "react-router";
import DonorLogin from "./pages/Donor/Login.tsx";
import AdminLogin from "./pages/Admin/Login.tsx";
import DonorSignUp from "./pages/Donor/SignUp.tsx";
import DonorRequests from "./pages/Donor/Requests.tsx";
import AdminRequests from "./pages/Admin/Requests.tsx";
import NewRequest from "./pages/Admin/NewRequest.tsx";
import RequestDetails from "./pages/Admin/RequestDetails.tsx";
import DonorLayout from "./components/Layout/DonorLayout.tsx";
import AdminLayout from "./components/Layout/AdminLayout.tsx";
import DonorHistory from "./pages/Donor/History.tsx";
import DonorHealth from "./pages/Donor/Health.tsx";
import DonorProfile from "./pages/Donor/Profile.tsx";
import AdminTeam from "./pages/Admin/Team.tsx";
import AdminProfile from "./pages/Admin/Profile.tsx";
import AdminOldRequests from "./pages/Admin/OldRequests.tsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<DonorLogin />} />
        <Route path="/admin_login" element={<AdminLogin />} />
        <Route path="/donor_signup" element={<DonorSignUp />} />

        {/* Signed-in donor pages: share the header + sidebar */}
        <Route element={<DonorLayout />}>
          <Route path="/donor_requests" element={<DonorRequests />} />
          <Route path="/donor_history" element={<DonorHistory />} />
          <Route path="/donor_health" element={<DonorHealth />} />
          <Route path="/donor_profile" element={<DonorProfile />} />
        </Route>

        {/* Admin pages */}
        <Route element={<AdminLayout />}>
          <Route path="/admin_requests" element={<AdminRequests />} />
          <Route
            path="/admin_requests/:request_id"
            element={<RequestDetails />}
          />
          <Route path="/admin_new_request" element={<NewRequest />} />
          <Route path="/admin_old_requests" element={<AdminOldRequests />} />
          <Route path="/admin_team" element={<AdminTeam />} />
          <Route path="/admin_profile" element={<AdminProfile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
