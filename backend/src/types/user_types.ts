type UserJwtPayloadType = {
  id: number;
};

type UserType = UserJwtPayloadType & {
  full_name: string;
  email: string;
  password_hash: string;
  phone_nb: string;
  role: "user" | "admin";
  created_at: Date;
  updated_at: Date;
};

export type { UserType, UserJwtPayloadType };
