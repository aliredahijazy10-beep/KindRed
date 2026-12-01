import AccountHeader from "../../components/Header/AccountHeader";
import Box from "../../components/Box.tsx";
import Title from "../../components/Title.tsx";
import logo from "../../assets/icons/kindred-icon-1024.png";

const DonorLogin = () => {
  return (
    <>
      <main>
        <AccountHeader />
        <Box
          className="flex flex-col justify-content bg-red-100 rounded-lg mt-8 p-5"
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
              <Title
                title="A- O+ B+"
                className="text-brand"
              />
            </span>
          </Box>
          <hr className="border-brand my-7" />
          <Title
            title="Every blood type matters. Every act of kindness counts."
            className="text-eyebrow text-brand-dark font-serif"
          />
        </Box>
        <Box className=""></Box>
      </main>
    </>
  );
};

export default DonorLogin;
