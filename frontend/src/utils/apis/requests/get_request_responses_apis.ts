import axios from "axios";
import type { getRequestResponsesResponseType } from "../../../types/apis/requests/admin_requests";
import { REQUESTS_URL } from "../../constants";

const getRequestResponsesApi = async (
  request_id: string,
): Promise<getRequestResponsesResponseType> => {
  try {
    const url = `${REQUESTS_URL}/${request_id}/responses`;

    const response = await axios.get(url, { withCredentials: true });

    return {
      status: "success",
      request: response.data.request,
      responders: response.data.responders,
    };
  } catch (error: any) {
    return {
      status: "error",
      text: error.response?.data?.message ?? error.message,
      unauthorized: error.response?.status == 401,
    };
  }
};

export { getRequestResponsesApi };
