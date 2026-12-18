import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Label from "../../components/Label";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import updateAdminProfileValidator from "../../validations/requests/admins/validate_update_admin_profile";
import changeAdminPasswordValidator from "../../validations/requests/admins/validate_change_admin_password";
import { getMyAdminApi } from "../../utils/apis/admins/get_my_admin_apis";
import { updateAdminProfileApi } from "../../utils/apis/admins/update_admin_profile_apis";
import { changeAdminPasswordApi } from "../../utils/apis/admins/change_admin_password_apis";
import { setFullNameCookie } from "../../utils/cookies";
import { formatDate } from "../../utils/labels";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";
const labelClassName = "text-eyebrow font-semibold text-ink";
const buttonClassName =
  "rounded-lg bg-forest-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-700 hover:cursor-pointer";

const AdminProfile = () => {
  const navigate = useNavigate();

  // account (read-only)
  const [email, setEmail] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [memberSince, setMemberSince] = useState<string>("");

  // profile form
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [position, setPosition] = useState<string>("");
  const [workCity, setWorkCity] = useState<string>("");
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

  useEffect(() => {
    const load = async () => {
      const result = await getMyAdminApi();
      setLoading(false);

      if (result.status == "error" || !result.admin) {
        if (result.unauthorized) {
          navigate("/admin_login");
          return;
        }
        setProfileMessage({
          status: "error",
          text: result.text || "Something went wrong",
        });
        return;
      }

      const admin = result.admin;
      setEmail(admin.email);
      setOrganization(admin.organization);
      setMemberSince(admin.member_since);
      setFullName(admin.full_name);
      setPhone(admin.phone);
      setPosition(admin.position);
      setWorkCity(admin.work_city);
    };
    load();
  }, []);

  const save_profile = async () => {
    const result = updateAdminProfileValidator.safeParse({
      full_name: fullName,
      phone,
      position,
      work_city: workCity,
    });

    if (!result.success) {
      setProfileMessage({
        status: "error",
        text: result.error.issues[0]?.message ?? "Invalid input",
      });
      return;
    }

    const response = await updateAdminProfileApi(result.data);

    if (response.unauthorized) {
      navigate("/admin_login");
      return;
    }
    if (response.status == "success") {
      setFullNameCookie(result.data.full_name); // the header shows the new name
    }
    setProfileMessage({ status: response.status, text: response.text });
  };

  const change_password = async () => {
    const result = changeAdminPasswordValidator.safeParse({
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

    const response = await changeAdminPasswordApi(result.data);

    if (response.unauthorized) {
      navigate("/admin_login");
      return;
    }
    if (response.status == "success") {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
    setPasswordMessage({ status: response.status, text: response.text });
  };

  // "Ali Reda Hijazi" → "AR" (first 2 letters, for the round badge)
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
      <p className="text-eyebrow font-semibold text-forest-700">
        CARE DESK / PROFILE
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">Your account.</h1>
      <p className="mt-3 mb-8 text-ink-muted">
        Donors see your organization on every request you publish.
      </p>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* ---------- Left: the forms ---------- */}
        <div className="max-w-3xl flex-1">
          {/* ---------- Account (read-only) ---------- */}
          <section className="mb-6 flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <p className="text-eyebrow text-ink-muted">
                Email (used to sign in)
              </p>
              <p className="mt-1 font-semibold break-all text-ink">{email}</p>
            </div>
            <div>
              <p className="text-eyebrow text-ink-muted">Organization</p>
              <p className="mt-1 font-semibold text-ink">{organization}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-eyebrow text-ink-muted">Member since</p>
              <p className="mt-1 font-semibold text-ink">
                {memberSince ? formatDate(memberSince) : "—"}
              </p>
            </div>
          </section>

          {/* ---------- Work details ---------- */}
          <section className="mb-6 rounded-2xl border border-line bg-white p-5 sm:p-8">
            <h2 className="mb-4 font-semibold text-ink">Work details</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col">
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
                <Label text="Position" className={labelClassName} />
                <TextField
                  value={position}
                  setText={setPosition}
                  className={inputClassName}
                />
              </div>
              <div className="flex flex-col">
                <Label text="Work city" className={labelClassName} />
                <TextField
                  value={workCity}
                  setText={setWorkCity}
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
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-8">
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
                  placeholder="12 to 50 characters"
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
          {/* Box 1: your row on the Team page (updates while typing) */}
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-eyebrow font-semibold text-ink-muted">
              HOW YOUR TEAM SEES YOU
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-forest-100 text-sm font-semibold text-forest-800">
                {initials}
              </span>
              <div>
                <p className="font-semibold text-ink">{fullName || "—"}</p>
                <p className="text-eyebrow text-ink-muted">
                  {position || "—"} · {workCity || "—"}
                </p>
              </div>
            </div>
            <p className="mt-4 text-eyebrow text-ink-muted">Phone</p>
            <p className="text-sm font-semibold text-ink">{phone || "—"}</p>
          </div>

          {/* Box 2: what donors see on each request */}
          <div className="rounded-2xl bg-forest-50 p-6">
            <p className="text-eyebrow font-semibold text-forest-700">
              WHAT DONORS SEE
            </p>
            <p className="mt-3 text-eyebrow text-ink">
              Every request you publish is signed like this:
            </p>
            <div className="mt-3 rounded-xl bg-white p-3">
              <p className="text-sm font-semibold text-ink">
                {fullName || "—"}
              </p>
              <p className="text-eyebrow text-forest-700">{organization}</p>
            </div>
            <p className="mt-3 text-eyebrow text-ink-muted">
              Your phone number stays inside the care team.
            </p>
          </div>

          {/* Box 3: password tips (admin rule is 12 to 50) */}
          <div className="rounded-2xl bg-sage p-6">
            <p className="text-eyebrow font-semibold text-sage-ink">
              🔒 A STRONG ADMIN PASSWORD
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-1 pl-4 text-eyebrow text-ink">
              <li>12 to 50 characters long</li>
              <li>Mixes letters, numbers and symbols</li>
              <li>Never shared, even with your team</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
};

export default AdminProfile;
