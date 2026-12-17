import axios from "axios";
import type { updateAdminProfileDto } from "../../../validations/requests/admins/validate_update_admin_profile";
import type { adminSaveResponseType } from "../../../types/apis/admins/admin_profile";
import { ADMINS_URL } from "../../constants";

const updateAdminProfileApi = async (
  body: updateAdminProfileDto,
): Promise<adminSaveResponseType> => {
  try {
    const url = `${ADMINS_URL}/me/profile`;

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

export { updateAdminProfileApi };
