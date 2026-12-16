import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Label from "../../components/Label";
import TextField from "../../components/TextField";
import Select from "../../components/Select";
import Button from "../../components/Button";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import updateHealthValidator, {
  type updateHealthDto,
} from "../../validations/requests/donors/validate_update_health";
import { getMyDonorApi } from "../../utils/apis/donors/get_my_donor_apis";
import { updateHealthApi } from "../../utils/apis/donors/update_health_apis";
import {
  GENDER_OPTIONS,
  HEALTH_BLOOD_TYPE_OPTIONS,
  toDateInput,
} from "../../utils/labels";

const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";
const labelClassName = "text-eyebrow font-semibold text-ink";

// "" (empty field) → null, anything else stays as it is
const emptyToNull = (value: string) => (value.trim() == "" ? null : value);

const DonorHealth = () => {
  const navigate = useNavigate();

  // every field is text, like the inputs ("" = empty)
  const [bloodType, setBloodType] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [lastDonation, setLastDonation] = useState<string>("");
  const [medicalNotes, setMedicalNotes] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });

  // 1. fill the form with what's saved
  useEffect(() => {
    const load = async () => {
      const result = await getMyDonorApi();
      setLoading(false);

      if (result.status == "error" || !result.donor) {
        if (result.unauthorized) {
          navigate("/");
          return;
        }
        setMessage({
          status: "error",
          text: result.text || "Something went wrong",
        });
        return;
      }

      const donor = result.donor;
      setBloodType(donor.blood_type ?? "");
      setGender(donor.gender ?? "");
      setBirthDate(toDateInput(donor.birth_date));
      setWeight(donor.weight_kg == null ? "" : String(donor.weight_kg));
      setLastDonation(toDateInput(donor.last_donation_date));
      setMedicalNotes(donor.medical_notes ?? "");
    };
    load();
  }, []);

  // 2. check + save
  const save_health = async () => {
    const result = updateHealthValidator.safeParse({
      blood_type: emptyToNull(bloodType),
      birth_date: emptyToNull(birthDate),
      gender: emptyToNull(gender),
      weight_kg: emptyToNull(weight),
      medical_notes: emptyToNull(medicalNotes),
      last_donation_date: emptyToNull(lastDonation),
    });

    if (!result.success) {
      setMessage({
        status: "error",
        text: result.error.issues[0]?.message ?? "Invalid input",
      });
      return;
    }

    const body: updateHealthDto = result.data;
    const response = await updateHealthApi(body);

    if (response.unauthorized) {
      navigate("/");
      return;
    }
    setMessage({ status: response.status, text: response.text });
  };

  if (loading) {
    return <p className="text-ink-muted">Loading...</p>;
  }

  return (
    <>
      <p className="text-eyebrow font-semibold text-brand">
        YOUR KINDRED / HEALTH
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">
        Your health, kept up to date.
      </h1>
      <p className="mt-3 mb-8 text-ink-muted">
        These details help the care team find the right match. Every field is
        optional.
      </p>

      {/* ---------- Reminder ---------- */}
      <div className="mb-8 flex max-w-3xl gap-3 rounded-xl bg-sage p-5">
        <span className="text-sage-ink">🛡️</span>
        <p className="text-eyebrow text-ink">
          Medical staff always confirm your eligibility in person before a
          donation.
        </p>
      </div>

      <section className="max-w-3xl rounded-2xl border border-line bg-white p-8">
        {/* ---------- About you ---------- */}
        <h2 className="mb-4 font-semibold text-ink">About you</h2>
        <div className="grid grid-cols-3 gap-5">
          <div className="flex flex-col">
            <Label text="Blood type" className={labelClassName} />
            <Select
              value={bloodType}
              options={HEALTH_BLOOD_TYPE_OPTIONS}
              setValue={setBloodType}
              className="mt-2"
            />
          </div>
          <div className="flex flex-col">
            <Label text="Gender" className={labelClassName} />
            <Select
              value={gender}
              options={GENDER_OPTIONS}
              setValue={setGender}
              className="mt-2"
            />
          </div>
          <div className="flex flex-col">
            <Label text="Birth date" className={labelClassName} />
            <TextField
              value={birthDate}
              setText={setBirthDate}
              type="date"
              className={inputClassName}
            />
          </div>
        </div>

        {/* ---------- Donation ---------- */}
        <h2 className="mt-8 mb-4 font-semibold text-ink">Donation</h2>
        <div className="grid grid-cols-3 gap-5">
          <div className="flex flex-col">
            <Label text="Weight (kg)" className={labelClassName} />
            <TextField
              value={weight}
              setText={setWeight}
              type="number"
              placeholder="e.g. 70"
              className={inputClassName}
            />
          </div>
          <div className="flex flex-col">
            <Label text="Last donation" className={labelClassName} />
            <TextField
              value={lastDonation}
              setText={setLastDonation}
              type="date"
              className={inputClassName}
            />
          </div>
        </div>

        {/* ---------- Notes ---------- */}
        <h2 className="mt-8 mb-4 font-semibold text-ink">Medical notes</h2>
        <textarea
          value={medicalNotes}
          onChange={(e) => setMedicalNotes(e.target.value)}
          rows={4}
          maxLength={500}
          placeholder="Allergies, medication, recent illness... anything the care team should know."
          className="w-full rounded-lg border border-gray-300 bg-white p-3 text-eyebrow focus:outline-none focus:ring-2"
        />
        <p className="mt-1 text-right text-eyebrow text-ink-subtle">
          {medicalNotes.length}/500
        </p>

        {/* ---------- Message + save ---------- */}
        <div className="mt-6">
          <Message status={message.status} text={message.text} />
        </div>
        <div className="mt-6 flex justify-end">
          <Button
            title="Save health details"
            onClick={save_health}
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark hover:cursor-pointer"
          />
        </div>
      </section>
    </>
  );
};

export default DonorHealth;
