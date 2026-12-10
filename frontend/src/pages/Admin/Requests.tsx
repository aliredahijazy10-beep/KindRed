import { getFullNameFromCookie } from "../../utils/cookies";

const AdminRequests = () => {
  return (
    <h1 className="p-10 text-3xl">Welcome to your care desk, {getFullNameFromCookie()}</h1>
  );
};

export default AdminRequests;
