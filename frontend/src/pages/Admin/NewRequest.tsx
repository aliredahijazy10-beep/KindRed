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
import {
  BLOOD_TYPE_FORM_OPTIONS,
  URGENCY_FORM_OPTIONS,
} from "../../utils/labels";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";
const labelClassName = "text-eyebrow font-semibold text-ink";

const NewRequest = () => {
  const navigate = useNavigate();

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

    // 3. go to the new request's page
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

      <section className="max-w-3xl rounded-2xl border border-line bg-white p-8">
        {/* ---------- Patient ---------- */}
        <h2 className="mb-4 font-semibold text-ink">Patient</h2>
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2 flex flex-col">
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
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2 flex flex-col">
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
    </>
  );
};

export default NewRequest;
