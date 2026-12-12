import axios from "axios";
import type { respondToRequestResponseType } from "../../../types/apis/requests/donor_requests";
import { REQUESTS_URL } from "../../constants";

const respondToRequestApi = async (
  request_id: number,
): Promise<respondToRequestResponseType> => {
  try {
    const url = `${REQUESTS_URL}/${request_id}/respond`;

    const response = await axios.post(url, {}, { withCredentials: true });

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

export { respondToRequestApi };