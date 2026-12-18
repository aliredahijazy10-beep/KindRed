import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Label from "../../components/Label";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import updateProfileValidator from "../../validations/requests/donors/validate_update_profile";
import changePasswordValidator from "../../validations/requests/donors/validate_change_password";
import { getMyDonorApi } from "../../utils/apis/donors/get_my_donor_apis";
import { updateProfileApi } from "../../utils/apis/donors/update_profile_apis";
import { changePasswordApi } from "../../utils/apis/donors/change_password_apis";
import { setFullNameCookie } from "../../utils/cookies";
import { formatDate } from "../../utils/labels";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";
const labelClassName = "text-eyebrow font-semibold text-ink";
const buttonClassName =
  "rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark hover:cursor-pointer";

const DonorProfile = () => {
  const navigate = useNavigate();

  // account (read-only)
  const [email, setEmail] = useState<string>("");
  const [memberSince, setMemberSince] = useState<string>("");

  // profile form
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [profileMessage, setProfileMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  // password form
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [passwordMessage, setPasswordMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  const [loading, setLoading] = useState<boolean>(true);

  // fill the form with what's saved
  useEffect(() => {
    const load = async () => {
      const result = await getMyDonorApi();
      setLoading(false);

      if (result.status == "error" || !result.donor) {
        if (result.unauthorized) {
          navigate("/");
          return;
        }
        setProfileMessage({
          status: "error",
          text: result.text || "Something went wrong",
        });
        return;
      }

      const donor = result.donor;
      setEmail(donor.email);
      setMemberSince(donor.member_since);
      setFullName(donor.full_name);
      setPhone(donor.phone);
      setCity(donor.city);
    };
    load();
  }, []);

  const save_profile = async () => {
    const result = updateProfileValidator.safeParse({
      full_name: fullName,
      phone,
      city,
    });

    if (!result.success) {
      setProfileMessage({
        status: "error",
        text: result.error.issues[0]?.message ?? "Invalid input",
      });
      return;
    }

    const response = await updateProfileApi(result.data);

    if (response.unauthorized) {
      navigate("/");
      return;
    }
    if (response.status == "success") {
      setFullNameCookie(result.data.full_name); // the header shows the new name
    }
    setProfileMessage({ status: response.status, text: response.text });
  };

  const change_password = async () => {
    const result = changePasswordValidator.safeParse({
      current_password: currentPassword,
      new_password: newPassword,
      confirm_password: confirmPassword,
    });

    if (!result.success) {
      setPasswordMessage({
        status: "error",
        text: result.error.issues[0]?.message ?? "Invalid input",
      });
      return;
    }

    const response = await changePasswordApi(result.data);

    if (response.unauthorized) {
      navigate("/");
      return;
    }
    if (response.status == "success") {
      // empty the fields so the passwords don't stay on screen
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
    setPasswordMessage({ status: response.status, text: response.text });
  };

  // "Ali Reda" → "AR" (for the preview box)
  const initials = fullName
    .split(" ")
    .filter((part) => part != "")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (loading) {
    return <p className="text-ink-muted">Loading...</p>;
  }

  return (
    <>
      <p className="text-eyebrow font-semibold text-brand">
        YOUR KINDRED / PROFILE
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">Your account.</h1>
      <p className="mt-3 mb-8 text-ink-muted">
        Keep your contact details current so the care team can reach you.
      </p>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* ---------- Left: the forms ---------- */}
        <div className="max-w-3xl flex-1">
          {/* ---------- Account (read-only) ---------- */}
          <section className="mb-6 flex max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-eyebrow text-ink-muted">
                Email (used to sign in)
              </p>
              <p className="mt-1 font-semibold text-ink">{email}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-eyebrow text-ink-muted">Member since</p>
              <p className="mt-1 font-semibold text-ink">
                {memberSince ? formatDate(memberSince) : "—"}
              </p>
            </div>
          </section>

          {/* ---------- Contact details ---------- */}
          <section className="mb-6 max-w-3xl rounded-2xl border border-line bg-white p-5 sm:p-8">
            <h2 className="mb-4 font-semibold text-ink">Contact details</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col sm:col-span-2">
                <Label text="Full name" className={labelClassName} />
                <TextField
                  value={fullName}
                  setText={setFullName}
                  className={inputClassName}
                />
              </div>
              <div className="flex flex-col">
                <Label text="Phone number" className={labelClassName} />
                <TextField
                  value={phone}
                  setText={setPhone}
                  type="tel"
                  className={inputClassName}
                />
              </div>
              <div className="flex flex-col">
                <Label text="City" className={labelClassName} />
                <TextField
                  value={city}
                  setText={setCity}
                  className={inputClassName}
                />
              </div>
            </div>
            <div className="mt-6">
              <Message
                status={profileMessage.status}
                text={profileMessage.text}
              />
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                title="Save changes"
                onClick={save_profile}
                className={buttonClassName}
              />
            </div>
          </section>

          {/* ---------- Password ---------- */}
          <section className="max-w-3xl rounded-2xl border border-line bg-white p-5 sm:p-8">
            <h2 className="mb-4 font-semibold text-ink">Change password</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col sm:col-span-2">
                <Label text="Current password" className={labelClassName} />
                <TextField
                  value={currentPassword}
                  setText={setCurrentPassword}
                  type="password"
                  className={inputClassName}
                />
              </div>
              <div className="flex flex-col">
                <Label text="New password" className={labelClassName} />
                <TextField
                  value={newPassword}
                  setText={setNewPassword}
                  type="password"
                  placeholder="8 to 20 characters"
                  className={inputClassName}
                />
              </div>
              <div className="flex flex-col">
                <Label text="Confirm new password" className={labelClassName} />
                <TextField
                  value={confirmPassword}
                  setText={setConfirmPassword}
                  type="password"
                  className={inputClassName}
                />
              </div>
            </div>
            <div className="mt-6">
              <Message
                status={passwordMessage.status}
                text={passwordMessage.text}
              />
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                title="Change password"
                onClick={change_password}
                className={buttonClassName}
              />
            </div>
          </section>
        </div>

        {/* ---------- Right: side boxes ---------- */}
        <aside className="flex w-full flex-col gap-5 lg:sticky lg:top-8 lg:w-72 lg:shrink-0">
          {/* Box 1: what the care team sees (updates while typing) */}
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-eyebrow font-semibold text-ink-muted">
              WHAT THE CARE TEAM SEES
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand">
                {initials}
              </span>
              <div>
                <p className="font-semibold text-ink">{fullName || "—"}</p>
                <p className="text-eyebrow text-ink-muted">{city || "—"}</p>
              </div>
            </div>
            <p className="mt-4 text-eyebrow text-ink-muted">Phone</p>
            <p className="text-sm font-semibold text-ink">{phone || "—"}</p>
          </div>

          {/* Box 2: password tips */}
          <div className="rounded-2xl bg-sage p-6">
            <p className="text-eyebrow font-semibold text-sage-ink">
              🔒 A GOOD PASSWORD
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-1 pl-4 text-eyebrow text-ink">
              <li>8 to 20 characters long</li>
              <li>Mixes letters, numbers and symbols</li>
              <li>Isn't used on any other website</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
};

export default DonorProfile;
