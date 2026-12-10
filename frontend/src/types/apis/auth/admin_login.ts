type adminLoginRequestType = {
  email: string;
  password: string;
};

type adminLoginResponseType = {
  status: "error" | "success";
  text?: string;
  must_change_password?: boolean; // true → show the "Set your own password" step
};

type adminSetPasswordRequestType = {
  new_password: string;
  confirm_password: string;
};

type adminSetPasswordResponseType = {
  status: "error" | "success";
  text: string;
};

export type {
  adminLoginRequestType,
  adminLoginResponseType,
  adminSetPasswordRequestType,
  adminSetPasswordResponseType,
};
