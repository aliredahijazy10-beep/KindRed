import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Label from "../../components/Label";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import type { teamMemberType } from "../../types/apis/admins/admin_profile";
import createAdminValidator from "../../validations/requests/admins/validate_create_admin";
import { getTeamApi } from "../../utils/apis/admins/get_team_apis";
import { createAdminApi } from "../../utils/apis/admins/create_admin_apis";
import { formatDate } from "../../utils/labels";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";
const labelClassName = "text-eyebrow font-semibold text-ink";

const AdminTeam = () => {
  const navigate = useNavigate();

  // team list
  const [team, setTeam] = useState<teamMemberType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // "add a team member" form
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [position, setPosition] = useState<string>("");
  const [workCity, setWorkCity] = useState<string>("");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });
  const [temporaryPassword, setTemporaryPassword] = useState<string>("");

  const load_team = async () => {
    const result = await getTeamApi();
    setLoading(false);

    if (result.status == "error" || !result.team) {
      if (result.unauthorized) {
        navigate("/admin_login");
        return;
      }
      setError(result.text || "Something went wrong");
      return;
    }
    setTeam(result.team);
  };

  useEffect(() => {
    load_team();
  }, []);

  const add_admin = async () => {
    setTemporaryPassword(""); // hide the last one

    const result = createAdminValidator.safeParse({
      full_name: fullName,
      email,
      phone,
      position,
      work_city: workCity,
    });

    if (!result.success) {
      setMessage({
        status: "error",
        text: result.error.issues[0]?.message ?? "Invalid input",
      });
      return;
    }

    const response = await createAdminApi(result.data);

    if (response.unauthorized) {
      navigate("/admin_login");
      return;
    }
    setMessage({ status: response.status, text: response.text });

    if (response.status == "success") {
      setTemporaryPassword(response.temporary_password ?? "");
      // empty the form and show the new member in the list
      setFullName("");
      setEmail("");
      setPhone("");
      setPosition("");
      setWorkCity("");
      load_team();
    }
  };

  if (loading) {
    return <p className="text-ink-muted">Loading...</p>;
  }

  return (
    <>
      <p className="text-eyebrow font-semibold text-forest-700">
        CARE DESK / TEAM
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">Your care team.</h1>
      <p className="mt-3 mb-8 text-ink-muted">
        Everyone here works for the same organization and can manage requests.
      </p>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* ---------- Left: the team list ---------- */}
        <section className="max-w-3xl flex-1 rounded-2xl border border-line bg-white p-5 sm:p-8">
          <h2 className="mb-4 font-semibold text-ink">
            Members <span className="text-ink-muted">({team.length})</span>
          </h2>

          {error && <Message status="error" text={error} />}

          <div className="flex flex-col divide-y divide-line">
            {team.map((member) => (
              <div
                key={member.user_id}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-ink">
                    {member.full_name}
                    {member.is_pending && (
                      <span className="ml-2 rounded-full bg-warning-100 px-2 py-0.5 text-eyebrow font-semibold text-warning-700">
                        Hasn't signed in yet
                      </span>
                    )}
                  </p>
                  <p className="text-eyebrow text-ink-muted">
                    {member.position} · {member.work_city}
                  </p>
                  <p className="text-eyebrow text-ink-muted">
                    {member.email} · {member.phone}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-sm font-semibold text-ink">
                    {member.requests_count} requests
                  </p>
                  <p className="text-eyebrow text-ink-subtle">
                    Joined {formatDate(member.joined_at)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Right: add a team member ---------- */}
        <aside className="w-full rounded-2xl border border-line bg-white p-6 lg:w-80 lg:shrink-0">
          <h2 className="mb-4 font-semibold text-ink">Add a team member</h2>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <Label text="Full name" className={labelClassName} />
              <TextField
                value={fullName}
                setText={setFullName}
                className={inputClassName}
              />
            </div>
            <div className="flex flex-col">
              <Label text="Work email" className={labelClassName} />
              <TextField
                value={email}
                setText={setEmail}
                type="email"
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
                placeholder="e.g. Blood bank nurse"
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

          <div className="mt-5">
            <Message status={message.status} text={message.text} />
          </div>

          {/* shown once, right after adding someone */}
          {temporaryPassword && (
            <div className="mt-4 rounded-xl bg-warning-50 p-4">
              <p className="text-eyebrow font-semibold text-warning-700">
                TEMPORARY PASSWORD
              </p>
              <p className="mt-2 font-mono text-lg font-semibold text-ink">
                {temporaryPassword}
              </p>
              <p className="mt-2 text-eyebrow text-ink-muted">
                Give it to them privately. It won't be shown again, and they'll
                choose their own password when they first sign in.
              </p>
            </div>
          )}

          <Button
            title="Add to team"
            onClick={add_admin}
            className="mt-5 w-full rounded-lg bg-forest-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-700 hover:cursor-pointer"
          />
        </aside>
      </div>
    </>
  );
};

export default AdminTeam;
