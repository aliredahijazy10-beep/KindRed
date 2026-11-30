import type { authNavigateProps } from "../types/components/auth_navigate";
import { Link } from "react-router";

const AuthNavigate = ({ to, children }: authNavigateProps) => {
  return <Link to={to}>{children}</Link>;
};

export default AuthNavigate;
