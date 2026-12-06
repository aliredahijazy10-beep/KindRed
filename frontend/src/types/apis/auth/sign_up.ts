type signUpRequestType = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  password: string;
};

type signUpResponseType = {
  status: "error" | "success";
  text: string;
};

export type { signUpRequestType, signUpResponseType };
