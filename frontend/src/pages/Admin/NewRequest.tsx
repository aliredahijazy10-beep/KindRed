import { useState } from "react";
import { useNavigate } from "react-router";
import Label from "../../components/Label";
import TextField from "../../components/TextField";
import Select from "../../components/Select";
import Button from "../../components/Button";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import createRequestValidator, {
  type createRequestDto,
} from "../../validations/requests/requests/validate_create_request";
import { createRequestApi } from "../../utils/apis/requests/create_request_apis";
import Badge from "../../components/Badge";
import type {
  bloodType as bloodTypeType,
  urgencyType,
} from "../../types/apis/requests/donor_requests";
import {
  BLOOD_TYPE_FORM_OPTIONS,
  URGENCY_FORM_OPTIONS,
  BLOOD_TYPE_LABELS,
  URGENCY_LABELS,
  formatDateTime,
} from "../../utils/labels";
import { URGENCY_TONES } from "../../utils/tones";
import { useAppDispatch } from "../../redux/store/hooks";
import { addRequestToState } from "../../redux/features/admin_requests/admin_requests_slice";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";
const labelClassName = "text-eyebrow font-semibold text-ink";

const NewRequest = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [patientName, setPatientName] = useState<string>("");
  const [bloodType, setBloodType] = useState<string>("");
  const [unitsNeeded, setUnitsNeeded] = useState<string>("1");
  const [urgency, setUrgency] = useState<string>("standard");
  const [hospitalName, setHospitalName] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [neededBy, setNeededBy] = useState<string>("");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  const create_request = async () => {
    // 1. check the form (same pattern as sign up / login)
    const result = createRequestValidator.safeParse({
      patient_name: patientName,
      blood_type: bloodType,
      city,
      hospital_name: hospitalName,
      units_needed: unitsNeeded, // "2" → 2 (coerce)
      needed_by_date: neededBy, // "2026-12-20T18:00" → Date (coerce)
      urgency,
    });

    if (!result.success) {
      setMessage({
        status: "error",
        text: result.error.issues[0]?.message ?? "Invalid input",
      });
      return;
    }

    // 2. send it
    const body: createRequestDto = result.data;
    const response = await createRequestApi(body);

    if (response.status == "error") {
      if (response.unauthorized) {
        navigate("/admin_login");
        return;
      }
      setMessage({ status: "error", text: response.text });
      return;
    }

    // 3. add it to the shared list, so the Requests page has it right away
    const now = new Date().toISOString();
    dispatch(
      addRequestToState({
        ...body,
        id: response.id!,
        needed_by_date: body.needed_by_date.toISOString(), // the store keeps text, not Date objects
        status: "open",
        created_at: now,
        updated_at: now,
        responses: { total: 0, pending: 0, accepted: 0, donated: 0 },
      }),
    );

    // 4. go to the new request's page
    navigate(`/admin_requests/${response.id}`);
  };

  return (
    <>
      <p className="text-eyebrow font-semibold text-forest-700">
        CARE DESK / NEW REQUEST
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">
        Ask the community for help.
      </h1>
      <p className="mt-3 mb-8 text-ink-muted">
        Donors with a matching blood type will see this request as soon as you
        publish it.
      </p>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* ---------- Left: the form ---------- */}
        <section className="max-w-3xl flex-1 rounded-2xl border border-line bg-white p-5 sm:p-8">
          {/* ---------- Patient ---------- */}
          <h2 className="mb-4 font-semibold text-ink">Patient</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col sm:col-span-2">
              <Label text="Patient name" className={labelClassName} />
              <TextField
                value={patientName}
                setText={setPatientName}
                placeholder="e.g. Ali Al Reda Hijazi"
                className={inputClassName}
              />
            </div>
            <div className="flex flex-col">
              <Label text="Blood type needed" className={labelClassName} />
              <Select
                value={bloodType}
                options={BLOOD_TYPE_FORM_OPTIONS}
                setValue={setBloodType}
                className="mt-2"
              />
            </div>
            <div className="flex flex-col">
              <Label text="Units needed" className={labelClassName} />
              <TextField
                value={unitsNeeded}
                setText={setUnitsNeeded}
                type="number"
                className={inputClassName}
              />
            </div>
          </div>

          {/* ---------- Where and when ---------- */}
          <h2 className="mt-8 mb-4 font-semibold text-ink">Where and when</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col sm:col-span-2">
              <Label text="Hospital" className={labelClassName} />
              <TextField
                value={hospitalName}
                setText={setHospitalName}
                placeholder="e.g. Rafik Hariri University Hospital"
                className={inputClassName}
              />
            </div>
            <div className="flex flex-col">
              <Label text="City" className={labelClassName} />
              <TextField
                value={city}
                setText={setCity}
                placeholder="e.g. Beirut"
                className={inputClassName}
              />
            </div>
            <div className="flex flex-col">
              <Label text="Needed by" className={labelClassName} />
              <TextField
                value={neededBy}
                setText={setNeededBy}
                type="datetime-local"
                className={inputClassName}
              />
            </div>
            <div className="flex flex-col">
              <Label text="Urgency" className={labelClassName} />
              <Select
                value={urgency}
                options={URGENCY_FORM_OPTIONS}
                setValue={setUrgency}
                className="mt-2"
              />
            </div>
          </div>

          {/* ---------- Message + buttons ---------- */}
          <div className="mt-8">
            <Message status={message.status} text={message.text} />
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <Button
              title="Cancel"
              onClick={() => navigate("/admin_requests")}
              className="rounded-lg px-5 py-2.5 text-sm text-ink-muted hover:text-ink hover:cursor-pointer"
            />
            <Button
              title="Publish request"
              onClick={create_request}
              className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark hover:cursor-pointer"
            />
          </div>
        </section>

        {/* ---------- Right: side boxes ---------- */}
        <aside className="flex w-full flex-col gap-5 lg:sticky lg:top-8 lg:w-72 lg:shrink-0">
          {/* Box 1: live preview of the donor's card (updates while typing) */}
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-eyebrow font-semibold text-ink-muted">
              WHAT DONORS WILL SEE
            </p>
            <div className="mt-4 rounded-xl border border-line p-4">
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-100 text-lg font-semibold text-brand">
                  {bloodType
                    ? BLOOD_TYPE_LABELS[bloodType as bloodTypeType]
                    : "?"}
                </span>
                <Badge
                  text={URGENCY_LABELS[urgency as urgencyType]}
                  tone={URGENCY_TONES[urgency as urgencyType]}
                />
              </div>
              <p className="mt-3 font-semibold text-ink">
                {patientName || "Patient name"}
              </p>
              <p className="text-eyebrow text-ink-muted">
                {unitsNeeded || "?"} {unitsNeeded == "1" ? "unit" : "units"}{" "}
                needed · {city || "City"}
              </p>
              <p className="mt-3 text-eyebrow text-ink">
                🏥 {hospitalName || "Hospital"}
              </p>
              <p className="mt-1 text-eyebrow text-ink">
                🗓️ Needed by {neededBy ? formatDateTime(neededBy) : "—"}
              </p>
            </div>
          </div>

          {/* Box 2: checklist */}
          <div className="rounded-2xl bg-sage p-6">
            <p className="text-eyebrow font-semibold text-sage-ink">
              ✓ BEFORE YOU PUBLISH
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-4 text-eyebrow text-ink">
              <li>Confirm the blood type with the lab</li>
              <li>Use Critical only for the next 48 hours</li>
              <li>Ask for the units still missing, not the total</li>
              <li>Close the request as soon as the need is met</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
};

export default NewRequest;
