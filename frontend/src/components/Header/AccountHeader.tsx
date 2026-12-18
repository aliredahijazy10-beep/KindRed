import logo from "../../assets/icons/kindred-icon-1024.png";
import Title from "../Title.tsx";
import Button from "../Button.tsx";
import AuthNavigate from "../AuthNavigate.tsx";
import Box from "../Box.tsx";

const AccountHeader = () => {
  return (
    <header className="flex flex-row flex-wrap justify-between items-center gap-3 px-6 pt-4">
      <Box className="flex flex-row items-center ">
        <img
          src={logo}
          alt="Kindred Logo"
          loading="lazy"
          height="30"
          width="30"
        />
        <Title title="KindRed" className="text-sans" />
      </Box>
      <nav className="flex flex-row gap-3 bg-canvas-muted border border-none rounded-lg">
        <AuthNavigate to="/">
          <Button
            title="For Donors"
            className="text-center text-eyebrow border border-none rounded-lg hover:bg-surface hover:cursor-pointer p-2 text-sans font-bold hover:text-brand-700"
          />
        </AuthNavigate>
        <AuthNavigate to="/admin_login">
          <Button
            title="For care teams"
            className="text-center text-eyebrow border border-none rounded-lg hover:bg-surface hover:cursor-pointer p-2 text-sans font-bold hover:text-brand-700"
          />
        </AuthNavigate>
      </nav>
    </header>
  );
};

export default AccountHeader;
