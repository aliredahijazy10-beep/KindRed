import axios from "axios";
import type {
  donorRequestsFiltersType,
  getDonorRequestsResponseType,
} from "../../../types/apis/requests/donor_requests";
import { REQUESTS_URL } from "../../constants";

const getDonorRequestsApi = async (
  filters: donorRequestsFiltersType,
): Promise<getDonorRequestsResponseType> => {
  try {
    const url = `${REQUESTS_URL}/donor`;

    const params: Record<string, string> = {};
    if (filters.blood_type) params.blood_type = filters.blood_type;
    if (filters.city) params.city = filters.city;
    if (filters.urgency) params.urgency = filters.urgency;

    const response = await axios.get(url, {
      params,
      withCredentials: true,
    });

    return {
      status: "success",
      requests: response.data.requests,
      cities: response.data.cities,
    };
  } catch (error: any) {
    const status = error.response?.status;
    return {
      status: "error",
      text: error.response?.data?.message ?? error.message,
      unauthorized: status == 401 || status == 403,
    };
  }
};

export { getDonorRequestsApi };