import { getFullNameFromCookie } from "../../utils/cookies";

const DonorRequests = () => {
  return <h1 className="p-10 text-3xl">Welcome, {getFullNameFromCookie()}</h1>;
};

export default DonorRequests;