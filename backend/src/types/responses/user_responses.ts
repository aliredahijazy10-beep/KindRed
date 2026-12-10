type LoginResponseDtoType = {
  full_name: string;
  token: string;
};

type AdminLoginResponseDtoType = LoginResponseDtoType & {
  must_change_password: boolean;
};

export type { LoginResponseDtoType, AdminLoginResponseDtoType };
