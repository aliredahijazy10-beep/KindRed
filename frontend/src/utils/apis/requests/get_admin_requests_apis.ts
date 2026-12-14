import axios from "axios";
import type {
  adminStatusFilterType,
  getAdminRequestsResponseType,
} from "../../../types/apis/requests/admin_requests";
import { REQUESTS_URL } from "../../constants";

const getAdminRequestsApi = async (
  status: adminStatusFilterType,
): Promise<getAdminRequestsResponseType> => {
  try {
    const url = `${REQUESTS_URL}/admin`;

    const response = await axios.get(url, {
      params: status ? { status } : {}, // "" (All) → no ?status=
      withCredentials: true,
    });

    return {
      status: "success",
      requests: response.data.requests,
    };
  } catch (error: any) {
    const code = error.response?.status;
    return {
      status: "error",
      text: error.response?.data?.message ?? error.message,
      unauthorized: code == 401 || code == 403,
    };
  }
};

export { getAdminRequestsApi };
