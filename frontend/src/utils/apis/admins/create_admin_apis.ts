import axios from "axios";
import type { createAdminDto } from "../../../validations/requests/admins/validate_create_admin";
import type { createAdminResponseType } from "../../../types/apis/admins/admin_profile";
import { ADMINS_URL } from "../../constants";

const createAdminApi = async (
  body: createAdminDto,
): Promise<createAdminResponseType> => {
  try {
    const url = `${ADMINS_URL}/team`;

    const response = await axios.post(url, body, { withCredentials: true });

    return {
      status: "success",
      text: response.data.message,
      temporary_password: response.data.temporary_password,
    };
  } catch (error: any) {
    return {
      status: "error",
      text: error.response?.data?.message ?? error.message,
      unauthorized: error.response?.status == 401,
    };
  }
};

export { createAdminApi };
