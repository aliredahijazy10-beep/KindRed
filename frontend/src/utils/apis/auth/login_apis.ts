import axios from "axios";
import type {
  loginRequestType,
  loginResponseType,
} from "../../../types/apis/auth/login";
import { AUTH_URL } from "../../constants";
import { setFullNameCookie } from "../../cookies";

const loginApi = async ({
  email,
  password,
}: loginRequestType): Promise<loginResponseType> => {
  try {
    const url = `${AUTH_URL}/donor_login`;
    const body = {
      email,
      password,
    };

    const response = await axios.post(url, body, {
      withCredentials: true, // needed so the browser accepts and stores the token cookie
      headers: {
        "Content-Type": "application/json",
      },
    });

    setFullNameCookie(response.data.full_name);
    return {
      status: "success",
      text: "",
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

export { loginApi };
