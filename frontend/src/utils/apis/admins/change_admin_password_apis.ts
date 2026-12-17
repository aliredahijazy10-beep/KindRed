import axios from "axios";
import type { adminSaveResponseType } from "../../../types/apis/admins/admin_profile";
import { ADMINS_URL } from "../../constants";
import type { changeAdminPasswordDto } from "../../../validations/requests/admins/validate_change_admin_password"

const changeAdminPasswordApi = async (
  body: changeAdminPasswordDto,
): Promise<adminSaveResponseType> => {
  try {
    const url = `${ADMINS_URL}/me/password`;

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

export { changeAdminPasswordApi };
