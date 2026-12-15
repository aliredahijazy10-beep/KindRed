import axios from "axios";
import type { getDonorHistoryResponseType } from "../../../types/apis/responses/donor_history";
import { RESPONSES_URL } from "../../constants";

const getDonorHistoryApi = async (): Promise<getDonorHistoryResponseType> => {
  try {
    const url = `${RESPONSES_URL}/donor`;

    const response = await axios.get(url, { withCredentials: true });

    return {
      status: "success",
      responses: response.data.responses,
      summary: response.data.summary,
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

export { getDonorHistoryApi };
