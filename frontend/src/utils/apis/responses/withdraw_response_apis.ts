import axios from "axios";
import type { withdrawResponseResponseType } from "../../../types/apis/responses/donor_history";
import { RESPONSES_URL } from "../../constants";

const withdrawResponseApi = async (
  response_id: number,
): Promise<withdrawResponseResponseType> => {
  try {
    const url = `${RESPONSES_URL}/${response_id}/withdraw`;

    // PUT with an empty body: the server already knows who we are from the cookie
    const response = await axios.put(url, {}, { withCredentials: true });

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

export { withdrawResponseApi };
