import axios from "axios";
import type { updateHealthDto } from "../../../validations/requests/donors/validate_update_health";
import type { saveResponseType } from "../../../types/apis/donors/donor_profile";
import { DONORS_URL } from "../../constants";

const updateHealthApi = async (
  body: updateHealthDto,
): Promise<saveResponseType> => {
  try {
    const url = `${DONORS_URL}/me/health`;

    const response = await axios.put(url, body, { withCredentials: true });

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

export { updateHealthApi };
