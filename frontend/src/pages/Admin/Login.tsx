import { useState } from "react";
import { useNavigate } from "react-router";
import AccountHeader from "../../components/Header/AccountHeader";
import AccountFooter from "../../components/Footer/AccountFooter.tsx";
import Box from "../../components/Box.tsx";
import Title from "../../components/Title.tsx";
import Label from "../../components/Label.tsx";
import TextField from "../../components/TextField.tsx";
import Button from "../../components/Button.tsx";
import Message from "../../components/Message.tsx";
import logo from "../../assets/icons/kindred-icon-1024.png";
import type { messageProps } from "../../types/components/message";
import type { loginDto } from "../../validations/requests/auth/validate_login";
import loginValidator from "../../validations/requests/auth/validate_login";
import type { setPasswordDto } from "../../validations/requests/auth/validate_set_password";
import setPasswordValidator from "../../validations/requests/auth/validate_set_password";
import type {
  adminLoginResponseType,
  adminSetPasswordResponseType,
} from "../../types/apis/auth/admin_login";
import { adminLoginApi } from "../../utils/apis/auth/admin_login_apis";
import { adminSetPasswordApi } from "../../utils/apis/auth/admin_set_password_apis";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });
  const [mustChangePassword, setMustChangePassword] = useState<boolean>(false);
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [passwordMessage, setPasswordMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  const admin_login = async () => {
    const data: loginDto = {
      email,
      password,
    };
    const validation = loginValidator.safeParse(data);
    if (validation.error) {
      setMessage({
        status: "error",
        text: validation.error?.issues[0].message || "Something went wrong",
      });
      return;
    }

    const result: adminLoginResponseType = await adminLoginApi({
      email: email,
      password: password,
    });
    if (result.status == "error") {
      setMessage({
        status: "error",
        text: result.text || "Something went wrong",
      });
      return;
    }

    if (result.must_change_password) {
      setMessage({
        status: "success",
        text: "Temporary password accepted",
      });
      setMustChangePassword(true); // shows the second box below
      return;
    }

    setEmail("");
    setPassword("");
    navigate("/admin_requests");
  };

  const set_password = async () => {
    const data: setPasswordDto = {
      new_password: newPassword,
      confirm_password: confirmPassword,
    };
    const validation = setPasswordValidator.safeParse(data);
    if (validation.error) {
      setPasswordMessage({
        status: "error",
        text: validation.error?.issues[0].message || "Something went wrong",
      });
      return;
    }

    const result: adminSetPasswordResponseType = await adminSetPasswordApi({
      new_password: newPassword,
      confirm_password: confirmPassword,
    });
    if (result.status == "error") {
      setPasswordMessage({
        status: "error",
        text: result.text,
      });
      return;
    }

    setEmail("");
    setPassword("");
    setNewPassword("");
    setConfirmPassword("");
    navigate("/admin_requests");
  };

  return (
    <main>
      <AccountHeader />
      <article className="flex flex-col mt-8 mb-8 px-6 lg:flex-row">
        <Box className="order-last mt-8 flex flex-col bg-forest-800 rounded-lg p-5 lg:order-none lg:mt-0 lg:h-[680px] lg:w-1/2">
          <Title
            title="KINDRED / CARE TEAM"
            className="text-eyebrow text-brand-300"
          />
          <Title
            title="Behind every request, a person."
            className="text-5xl lg:text-display text-white font-serif mt-4"
          />
          <Title
            title="Bring donors, hospitals and hope closer together. A calmer place to coordinate the care that matters."
            className="mt-4 text-white/85"
          />
          <Box className="relative rounded-full border border-white/30 w-60 h-60 mt-8 flex items-center justify-center mx-auto">
            <Box className="flex items-center justify-center rounded-full border border-white/30 w-45 h-45">
              <img
                alt="kindred_logo"
                src={logo}
                loading="lazy"
                className="w-40 h-40"
              />
            </Box>
            <span className="mr-32 mb-20 sm:mr-70 absolute bg-white rounded-lg w-40 h-10 flex items-center justify-center">
              <span className="text-brand text-xl">♡</span>
              <Title
                title="People helping people"
                className="ml-1 text-eyebrow font-bold"
              />
            </span>
            <span className="tracking-widest ml-32 mt-30 sm:ml-70 absolute bg-white rounded-lg w-40 h-10 flex items-center justify-center">
              <Title title="A+ O− B+" className="text-brand" />
            </span>
          </Box>
          <hr className="border-white/20 my-7" />
          <Title
            title="Built for thoughtful coordination. Designed around people."
            className="text-eyebrow text-white/85"
          />
        </Box>

        <Box className="flex w-full flex-col rounded-lg lg:w-1/2 lg:p-5 lg:pl-10">
          <Title title="CARE TEAM ACCESS" className="text-eyebrow text-brand" />
          <Title
            title="Welcome to your care desk."
            className="text-3xl font-bold mt-2"
          />
          <Title
            title="Sign in with the administrator account provided by your Kindred team."
            className="text-eyebrow text-gray-600 mt-4"
          />

          <Label className="mt-4 text-eyebrow" text="Work email address" />
          <TextField
            placeholder="Enter your work email..."
            type="email"
            className={inputClassName}
            value={email}
            setText={setEmail}
          />
          <Label
            className="mt-4 text-eyebrow"
            text="Password or temporary password"
          />
          <TextField
            placeholder="Enter Password..."
            type="password"
            className={inputClassName}
            value={password}
            setText={setPassword}
          />
          <Box className="flex flex-row justify-between mt-2">
            <Title
              title="Use your assigned work account."
              className="text-eyebrow text-gray-600"
            />
            <Title
              title="Forgot password? Ask your organization administrator."
              className="text-eyebrow font-bold text-brand"
            />
          </Box>
          <Button
            title="→ Sign in to care team"
            onClick={admin_login}
            className="mt-6 mb-4 h-9 w-45 text-eyebrow bg-brand text-white rounded-lg p-2 hover:bg-brand-dark hover:cursor-pointer"
          />
          <Message status={message.status} text={message.text} />

          {mustChangePassword && (
            <Box className="flex flex-col mt-6 border border-line rounded-lg bg-white p-5">
              <Box className="flex flex-row justify-between items-center">
                <Title
                  title="Set your own password"
                  className="text-xl font-bold"
                />
                <Title
                  title="Action required"
                  className="text-eyebrow font-bold bg-warning-100 text-warning-700 rounded-full px-2 py-1"
                />
              </Box>
              <Title
                title="Required after temporary-password sign-in"
                className="text-eyebrow text-gray-600 mt-1"
              />
              <Box className="flex flex-col mt-4 bg-warning-50 rounded-lg p-3">
                <Title
                  title="ⓘ One more step."
                  className="text-eyebrow font-bold"
                />
                <Title
                  title="Create a personal password before accessing requests or donor information."
                  className="text-eyebrow text-gray-600 mt-1"
                />
              </Box>

              <Label className="mt-4 text-eyebrow" text="New password" />
              <TextField
                placeholder="At least 12 characters..."
                type="password"
                className={inputClassName}
                value={newPassword}
                setText={setNewPassword}
              />
              <Title
                title="At least 12 characters. Do not reuse your temporary password."
                className="mt-2 text-eyebrow text-gray-600"
              />
              <Label
                className="mt-4 text-eyebrow"
                text="Confirm new password"
              />
              <TextField
                placeholder="Retype new password..."
                type="password"
                className={inputClassName}
                value={confirmPassword}
                setText={setConfirmPassword}
              />
              <Title
                title="🔒 Workspace access stays locked until this step is complete."
                className="mt-4 text-eyebrow text-gray-600"
              />
              <Button
                title="→ Set password & continue"
                onClick={set_password}
                className="mt-4 mb-4 h-9 w-50 text-eyebrow bg-brand text-white rounded-lg p-2 hover:bg-brand-dark hover:cursor-pointer"
              />
              <Message
                status={passwordMessage.status}
                text={passwordMessage.text}
              />
            </Box>
          )}

          <Title
            title="Admin accounts are created by your team, not through public registration. Need access or a reset? Contact your organization administrator."
            className="text-eyebrow text-gray-600 mt-6"
          />
        </Box>
      </article>
      <AccountFooter />
    </main>
  );
};

export default AdminLogin;
