import { Link } from "react-router";
import logo from "../../assets/icons/kindred-icon-1024.png";

const AccountHeader = () => {
  return (
    <header className="flex flex-row justify-between items-center p-4 bg-red-100">
      <section className="flex flex-row items-center ">
        <img src={logo} alt="Kindred Logo" loading="lazy" height="30" width="30" />
        <h1 className="text-sans">KindRed</h1>
      </section>
      <nav className="flex flex-row gap-2 bg-canvas-muted border border-none rounded-lg">
        <Link to="/donor_login">
          <button className="border border-none rounded-lg hover:bg-surface hover:cursor-pointer">
            <h6 className="text-sans font-bold hover:text-brand-700">For Donors</h6>
          </button>
        </Link>
        <Link to="/admin_login">
          <button className="border border-none rounded-lg hover:bg-surface hover:cursor-pointer">
            <h6 className="text-sans font-bold hover:text-brand-700">For care teams</h6>
          </button>
        </Link>
      </nav>
    </header>
  );
};

export default AccountHeader;
