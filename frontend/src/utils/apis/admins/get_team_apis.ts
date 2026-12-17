import axios from "axios";
import type { getTeamResponseType } from "../../../types/apis/admins/admin_profile";
import { ADMINS_URL } from "../../constants";

const getTeamApi = async (): Promise<getTeamResponseType> => {
  try {
    const url = `${ADMINS_URL}/team`;

    const response = await axios.get(url, { withCredentials: true });

    return {
      status: "success",
      team: response.data.team,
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

export { getTeamApi };
