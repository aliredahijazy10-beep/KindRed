import axios from "axios";
import type { getMyAdminResponseType } from "../../../types/apis/admins/admin_profile";
import { ADMINS_URL } from "../../constants";

const getMyAdminApi = async (): Promise<getMyAdminResponseType> => {
  try {
    const url = `${ADMINS_URL}/me`;

    const response = await axios.get(url, { withCredentials: true });

    return {
      status: "success",
      admin: response.data.admin,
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

export { getMyAdminApi };
