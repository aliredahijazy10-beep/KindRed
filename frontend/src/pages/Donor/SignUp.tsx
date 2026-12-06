import Box from "../../components/Box";
import AccountFooter from "../../components/Footer/AccountFooter";
import AccountHeader from "../../components/Header/AccountHeader";
import Title from "../../components/Title";
import logo from "../../assets/icons/kindred-icon-1024.png";
import Label from "../../components/Label";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import Message from "../../components/Message";
import AuthNavigate from "../../components/AuthNavigate";
import { useState } from "react";
import type { messageProps } from "../../types/components/message";
import type { createAccountDto } from "../../validations/requests/auth/validate_create_account";
import CreateAccountValidator from "../../validations/requests/auth/validate_create_account";
import type { signUpResponseType } from "../../types/apis/auth/sign_up";
import signUpApi from "../../utils/apis/auth/sign_up_apis";

const DonorSignUp = () => {
  const [email, setEmail] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  const donor_signup = async () => {
    const data: createAccountDto = {
      fullName,
      email,
      phone: Number(phone),
      city,
      password,
      confirmPassword,
    };
    const validation = CreateAccountValidator.safeParse(data);
    if (validation.error) {
      setMessage({
        status: "error",
        text: validation.error?.issues[0].message || "Something went wrong",
      });
      return;
    }
    const result: signUpResponseType = await signUpApi({
      fullName: fullName,
      email:email,
      phone: Number(phone),
      city:city,
      password: password,
    });
    if (result.status == "success") {
      setMessage({
        status: result.status,
        text: result.text,
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCity("");
      setPassword("");
      setConfirmPassword("");
      return;
    }
    setMessage({
      status: result.status,
      text: result.text,
    });
  };

  return (
    <main>
      <AccountHeader />
      <article className="flex flex-row mt-8">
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
          className="flex flex-col justify-content rounded-lg pl-10"
          height="680px"
          width="min(50%)"
        >
          <Title
            title="BECOME PART OF SOMETHING GOOD"
            className="text-eyebrow text-brand"
          />
          <Title
            title="Your kindness starts here."
            className="text-3xl font-bold mt-2"
          />
          <Title
            title="Create your donor account. You can add your health details once you're in."
            className="text-eyebrow text-gray-600 mt-4 "
          />
          <Box className="flex flex-row mt-4 gap-2">
            <div className="h-5 w-27 bg-red-100 rounded-lg flex items-center justify-center">
              <Title
                title="🩸Donor account"
                className="font-bold text-eyebrow text-brand"
              />
            </div>
            <Title
              title="For people who want to give"
              className="text-eyebrow text-gray-600"
            />
          </Box>
          <Label className="mt-4 text-eyebrow" text="Full name" />
          <TextField
            placeholder="Enter your full name..."
            type="text"
            className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
            value={fullName}
            setText={setFullName}
          />
          <Label className="mt-4 text-eyebrow" text="Email address" />
          <TextField
            placeholder="Enter Email Address..."
            type="email"
            className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
            value={email}
            setText={setEmail}
          />
          <Title
            title="One account per email address. Use an address you can access."
            className="mt-2 text-eyebrow text-gray-600"
          />
          <Box className="flex flex-row mt-2 gap-2">
            <div className="flex flex-col w-1/2">
              <Label className="mt-4 text-eyebrow" text="Phone number" />
              <TextField
                placeholder="Enter your phone number..."
                type="tel"
                className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
                value={phone}
                setText={setPhone}
              />
            </div>
            <div className="flex flex-col w-1/2">
              <Label className="mt-4 text-eyebrow" text="City" />
              <TextField
                placeholder="Enter your city..."
                type="text"
                className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
                value={city}
                setText={setCity}
              />
            </div>
          </Box>
          <Label className="mt-4 text-eyebrow" text="Password" />
          <TextField
            placeholder="Enter Password..."
            type="password"
            className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
            value={password}
            setText={setPassword}
          />
          <Title
            title="At least 8 characters, with a mix of letters, numbers and symbols"
            className="mt-2 text-eyebrow text-gray-600"
          />
          <Label className="mt-4 text-eyebrow" text="Confirm password" />
          <TextField
            placeholder="Retype Password..."
            type="password"
            className="text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
            value={confirmPassword}
            setText={setConfirmPassword}
          />
          <Button
            title="→ Create my donor account"
            onClick={donor_signup}
            className="mb-5 mt-4 h-9 w-45 text-eyebrow bg-brand text-white rounded-lg p-2 hover:bg-brand-dark"
          />
          <Message status={message.status} text={message.text} />
          <Box className="flex flex-row gap-2 mt-2">
            <Title
              title="Already part of KindRed?"
              className="text-eyebrow text-gray-600"
            />
            <AuthNavigate to="/">
              <Title
                title="Sign in →"
                className="font-bold text-eyebrow text-brand hover:text-brand-dark"
              />
            </AuthNavigate>
          </Box>
          <Title
            title="Creating an account doesn't confirm donation eligibility. Donation staff will assess your suitability before you give."
            className="text-small text-gray-600 mt-2"
          />
        </Box>
      </article>
      <AccountFooter className="mt-20" />
    </main>
  );
};

export default DonorSignUp;
