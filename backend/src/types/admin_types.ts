// What the Admin profile page shows
type AdminProfileType = {
  full_name: string;
  email: string;
  phone: string;
  member_since: Date;
  organization: string;
  position: string;
  work_city: string;
};

// One row on the Team page
type TeamMemberType = {
  user_id: number;
  full_name: string;
  email: string;
  phone: string;
  position: string;
  work_city: string;
  joined_at: Date;
  requests_count: number;
  is_pending: boolean; // still on the temporary password
};

type CreateAdminType = {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  work_city: string;
};

type UpdateAdminProfileType = {
  full_name: string;
  phone: string;
  position: string;
  work_city: string;
};

export type {
  AdminProfileType,
  TeamMemberType,
  CreateAdminType,
  UpdateAdminProfileType,
};
