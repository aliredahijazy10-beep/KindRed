import axios from "axios";
import { AUTH_URL } from "../../constants";
import { clearFullNameCookie } from "../../cookies";

const logoutApi = async (): Promise<void> => {
  try {
    await axios.post(`${AUTH_URL}/logout`, {}, { withCredentials: true });
  } catch {
    // even if the server is unreachable, still clear what we can
  }
  clearFullNameCookie();
};

export { logoutApi };