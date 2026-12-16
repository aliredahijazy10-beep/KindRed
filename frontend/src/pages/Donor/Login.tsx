import AccountHeader from "../../components/Header/AccountHeader";
import Box from "../../components/Box.tsx";
import Title from "../../components/Title.tsx";
import logo from "../../assets/icons/kindred-icon-1024.png";
import TextField from "../../components/TextField.tsx";
import Label from "../../components/Label.tsx";
import Button from "../../components/Button.tsx";
import Message from "../../components/Message.tsx";
import type { messageProps } from "../../types/components/message";
import { useState } from "react";
import AuthNavigate from "../../components/AuthNavigate.tsx";
import AccountFooter from "../../components/Footer/AccountFooter.tsx";
import { useNavigate } from "react-router";
import type { loginDto } from "../../validations/requests/auth/validate_login";
import loginValidator from "../../validations/requests/auth/validate_login";
import type { loginResponseType } from "../../types/apis/auth/login";
import { loginApi } from "../../utils/apis/auth/login_apis";

const DonorLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  const donor_login = async () => {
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

    const result: loginResponseType = await loginApi({
      email: email,
      password: password,
    });
    if (result.status == "success") {
      setEmail("");
      setPassword("");
      navigate("/donor_requests");
      return;
    }
    setMessage({
      status: result.status,
      text: result.text || "Something went wrong",
    });
  };

  return (
    <>
      <main>
        <AccountHeader />
        <article className="flex flex-row mt-8 mb-8 px-6">
          <Box
            className="flex flex-col justify-content bg-red-100 rounded-lg p-5"
            height="680px"
            width="min(50%)"
          >
            <Title
              title="GIVE A LITTLE. CHANGE A LIFE"
              className="text-eyebrow text-brand"
            />
            <Title
              title="We have more in common than we think."
              className="text-display text-brand-dark font-serif mt-4"
            />
            <Title
              title="Your next donation could be someone's next chapter. Join a community that shows up for each other."
              className="mt-4 text-brand"
            />
            <Box className="relative rounded-full border border-brand w-60 h-60 mt-8 flex items-center justify-center mx-auto">
              <Box className="rounded-full border border-brand w-45 h-45">
                <img
                  alt="kindred_logo"
                  src={logo}
                  loading="lazy"
                  className="w-40 h-40 flex items-center justify-center m-auto"
                />
              </Box>
              <span className="mr-70 mb-20 absolute bg-white rounded-lg w-40 h-10 flex items-center justify-center">
                <span className="text-brand text-xl">♡</span>
                <Title
                  title="People helping people"
                  className="ml-1 text-eyebrow font-bold"
                />
              </span>
              <span className="tracking-widest ml-70 mt-30 absolute bg-white rounded-lg w-40 h-10 flex items-center justify-center">
                <Title title="A- O+ B+" className="text-brand" />
              </span>
            </Box>
            <hr className="border-brand my-7" />
            <Title
              title="Every blood type matters. Every act of kindness counts."
              className="text-eyebrow text-brand-dark font-serif"
            />
          </Box>
          <Box
            className="flex flex-col justify-content rounded-lg p-5 pl-10"
            height="680px"
            width="min(50%)"
          >
            <Title
              title="WELCOME BACK TO KINDRED"
              className="text-eyebrow text-brand"
            />
            <Title
              title="Good to see you again."
              className="text-3xl font-bold mt-2"
            />
            <Title
              title="Sign in to find local requests and keep your donation journey going."
              className="text-eyebrow text-gray-600 mt-4 "
            />
            <Label className="mt-4 text-eyebrow" text="Email address" />
            <TextField
              placeholder="Enter Email Address..."
              type="email"
              className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
              value={email}
              setText={setEmail}
            />
            <Label className="mt-4 text-eyebrow" text="Password" />
            <TextField
              placeholder="Enter Password..."
              type="password"
              className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
              value={password}
              setText={setPassword}
            />
            <Button
              title="→ Sign in to KindRed"
              onClick={donor_login}
              className="mt-8 mb-5 h-9 w-35 text-eyebrow bg-brand text-white rounded-lg p-2 hover:bg-brand-dark"
            />
            <Message status={message.status} text={message.text} />
            <hr className="mt-5" />
            <Box className="flex flex-row mt-4 gap-2">
              <Title
                title="New to the community?"
                className="text-eyebrow text-gray-600"
              />
              <AuthNavigate to="/donor_signup">
                <Title
                  title="Create an account →"
                  className="font-bold text-eyebrow text-brand hover:text-brand-dark"
                />
              </AuthNavigate>
            </Box>
            <Box className="h-20 flex flex-row mt-4 gap-2 bg-sage p-2 rounded-lg">
              <div>
                <Title title="🛡️" />
              </div>
              <div className="mt-1">
                <Title
                  title="Your health information stays personal."
                  className="text-eyebrow font-bold"
                />
                <Title
                  title="We only share the details needed to coordinate your response with the care team. You stay in control of your profile."
                  className="text-eyebrow text-gray-600"
                />
              </div>
            </Box>
            <Box className="flex flex-row mt-4 gap-2">
              <Title
                title="🏥 Coordinating donations?"
                className="text-eyebrow text-gray-600"
              />
              <AuthNavigate to="/admin_login">
                <Title
                  title="Use the care team sign in ↗"
                  className="font-bold text-eyebrow text-brand hover:text-brand-dark"
                />
              </AuthNavigate>
            </Box>
          </Box>
        </article>
        <AccountFooter />
      </main>
    </>
  );
};

export default DonorLogin;
