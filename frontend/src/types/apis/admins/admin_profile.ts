// What GET /admins/me sends back
type adminProfileType = {
  full_name: string;
  email: string;
  phone: string;
  member_since: string;
  organization: string;
  position: string;
  work_city: string;
};

// One row of GET /admins/team
type teamMemberType = {
  user_id: number;
  full_name: string;
  email: string;
  phone: string;
  position: string;
  work_city: string;
  joined_at: string;
  requests_count: number;
  is_pending: boolean; // still on the temporary password
};

type getMyAdminResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean; // true → not signed in as an admin
  admin?: adminProfileType;
};

type getTeamResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean;
  team?: teamMemberType[];
};

type createAdminResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
  temporary_password?: string; // only on success
};

// Used by the profile and password "save" calls
type adminSaveResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
};

export type {
  adminProfileType,
  teamMemberType,
  getMyAdminResponseType,
  getTeamResponseType,
  createAdminResponseType,
  adminSaveResponseType,
};
