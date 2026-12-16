import type {
  bloodType,
  responseStatusType,
  urgencyType,
  requestStatusType,
} from "../types/apis/requests/donor_requests";
import type { genderType } from "../types/apis/donors/donor_profile";

const BLOOD_TYPE_LABELS: Record<bloodType, string> = {
  A_P: "A+",
  A_N: "A−",
  B_P: "B+",
  B_N: "B−",
  AB_P: "AB+",
  AB_N: "AB−",
  O_P: "O+",
  O_N: "O−",
};

const URGENCY_LABELS: Record<urgencyType, string> = {
  critical: "Critical",
  high: "High",
  standard: "Standard",
};

const RESPONSE_LABELS: Record<responseStatusType, string> = {
  pending: "Pending",
  accepted: "Confirmed",
  rejected: "Not selected",
  donated: "Donated",
  cancelled: "Withdrawn",
};

// Options for the filter dropdowns ("" = All)
const BLOOD_TYPE_OPTIONS = [
  { value: "", label: "All blood types" },
  ...Object.entries(BLOOD_TYPE_LABELS).map(([value, label]) => ({
    value,
    label,
  })),
];

const URGENCY_OPTIONS = [
  { value: "", label: "All urgency levels" },
  ...Object.entries(URGENCY_LABELS).map(([value, label]) => ({ value, label })),
];

// "2026-10-28T18:00:00.000Z" → "28 Oct 2026, 18:00"
const formatDateTime = (iso: string) => {
  const date = new Date(iso);
  const day = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${day}, ${time}`;
};

// "2026-10-26T09:15:00.000Z" → "26 Oct 2026"
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const REQUEST_STATUS_LABELS: Record<requestStatusType, string> = {
  open: "Open",
  fulfilled: "Fulfilled",
  cancelled: "Cancelled",
  expired: "Expired",
};

// For the "New request" form: no "All" option, the admin must choose
const BLOOD_TYPE_FORM_OPTIONS = [
  { value: "", label: "Choose a blood type" },
  ...BLOOD_TYPE_OPTIONS.slice(1),
];

const URGENCY_FORM_OPTIONS = URGENCY_OPTIONS.slice(1); // Critical, High, Standard

const GENDER_LABELS: Record<genderType, string> = {
  male: "Male",
  female: "Female",
};

// Health form: "" = not filled in yet
const HEALTH_BLOOD_TYPE_OPTIONS = [
  { value: "", label: "I don't know yet" },
  ...BLOOD_TYPE_OPTIONS.slice(1),
];

const GENDER_OPTIONS = [
  { value: "", label: "Prefer not to say" },
  ...Object.entries(GENDER_LABELS).map(([value, label]) => ({ value, label })),
];

// "2026-03-14T00:00:00.000Z" → "2026-03-14" (what <input type="date"> expects)
const toDateInput = (iso: string | null) => (iso ? iso.slice(0, 10) : "");

export {
  BLOOD_TYPE_LABELS,
  URGENCY_LABELS,
  RESPONSE_LABELS,
  BLOOD_TYPE_OPTIONS,
  URGENCY_OPTIONS,
  formatDateTime,
  formatDate,
  REQUEST_STATUS_LABELS,
  BLOOD_TYPE_FORM_OPTIONS,
  URGENCY_FORM_OPTIONS,
  GENDER_LABELS,
  HEALTH_BLOOD_TYPE_OPTIONS,
  GENDER_OPTIONS,
  toDateInput,
};
