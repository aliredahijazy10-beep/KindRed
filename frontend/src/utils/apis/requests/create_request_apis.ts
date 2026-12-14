import axios from "axios";
import type { createRequestDto } from "../../../validations/requests/requests/validate_create_request";
import type { createRequestResponseType } from "../../../types/apis/requests/admin_requests";
import { REQUESTS_URL } from "../../constants";

const createRequestApi = async (
  body: createRequestDto,
): Promise<createRequestResponseType> => {
  try {
    const url = `${REQUESTS_URL}`;

    // axios turns the Date into text like "2026-12-20T18:00:00.000Z"
    const response = await axios.post(url, body, { withCredentials: true });

    return {
      status: "success",
      text: response.data.message,
      id: response.data.id,
    };
  } catch (error: any) {
    return {
      status: "error",
      text: error.response?.data?.message ?? error.message,
      unauthorized: error.response?.status == 401,
    };
  }
};

export { createRequestApi };
