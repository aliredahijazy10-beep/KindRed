import axios from "axios";
import type { getMyDonorResponseType } from "../../../types/apis/donors/donor_profile";
import { DONORS_URL } from "../../constants";

const getMyDonorApi = async (): Promise<getMyDonorResponseType> => {
  try {
    const url = `${DONORS_URL}/me`;

    const response = await axios.get(url, { withCredentials: true });

    return {
      status: "success",
      donor: response.data.donor,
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

export { getMyDonorApi };
