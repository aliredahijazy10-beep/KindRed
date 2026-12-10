import axios from "axios";
import type {
  adminSetPasswordRequestType,
  adminSetPasswordResponseType,
} from "../../../types/apis/auth/admin_login";
import { AUTH_URL } from "../../constants";

const adminSetPasswordApi = async ({
  new_password,
  confirm_password,
}: adminSetPasswordRequestType): Promise<adminSetPasswordResponseType> => {
  try {
    const url = `${AUTH_URL}/admin_set_password`;
    const body = {
      new_password,
      confirm_password,
    };

    const response = await axios.put(url, body, {
      withCredentials: true, // sends the token cookie so the server knows who we are
      headers: {
        "Content-Type": "application/json",
      },
    });

    return {
      status: "success",
      text: response.data.message,
    };
  } catch (error: any) {
    if (error.response?.data?.message) {
      return {
        status: "error",
        text: error.response.data.message,
      };
    }
    return {
      status: "error",
      text: error.message,
    };
  }
};

export { adminSetPasswordApi };
