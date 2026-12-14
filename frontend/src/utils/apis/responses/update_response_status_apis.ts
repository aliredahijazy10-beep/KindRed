import axios from "axios";
import type { adminActionResponseType } from "../../../types/apis/requests/admin_requests";
import { RESPONSES_URL } from "../../constants";

const updateResponseStatusApi = async (
  response_id: number,
  status: "accepted" | "rejected" | "donated",
): Promise<adminActionResponseType> => {
  try {
    const url = `${RESPONSES_URL}/${response_id}`;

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

export { updateResponseStatusApi };
