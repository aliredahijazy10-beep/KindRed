import axios from "axios";
import type {
  adminLoginRequestType,
  adminLoginResponseType,
} from "../../../types/apis/auth/admin_login";
import { AUTH_URL } from "../../constants";
import { setFullNameCookie } from "../../cookies";

const adminLoginApi = async ({
  email,
  password,
}: adminLoginRequestType): Promise<adminLoginResponseType> => {
  try {
    const url = `${AUTH_URL}/admin_login`;
    const body = {
      email,
      password,
    };

    const response = await axios.post(url, body, {
      withCredentials: true, // needed so the browser stores the token cookie
      headers: {
        "Content-Type": "application/json",
      },
    });

    setFullNameCookie(response.data.full_name);
    return {
      status: "success",
      text: "",
      must_change_password: response.data.must_change_password,
    };
  } catch (error: any) {
    if (error.response?.status == 401 || error.response?.status == 400) {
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

export { adminLoginApi };
