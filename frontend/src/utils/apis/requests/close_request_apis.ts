import axios from "axios";
import type { adminActionResponseType } from "../../../types/apis/requests/admin_requests";
import { REQUESTS_URL } from "../../constants";

const closeRequestApi = async (
  request_id: number,
  status: "fulfilled" | "cancelled",
): Promise<adminActionResponseType> => {
  try {
    const url = `${REQUESTS_URL}/${request_id}/status`;

    const response = await axios.put(
      url,
      { status },
      { withCredentials: true },
    );

    return {
      status: "success",
      text: response.data.message,
    };
  } catch (error: any) {
    return {
      status: "error",
      text: error.response?.data?.message ?? error.message,
      unauthorized: error.response?.status == 401,
    };
  }
};

export { closeRequestApi };
