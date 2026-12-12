// Adds sample blood requests so the donor Requests page has something to show.
// Run once:  npx tsx src/scripts/seed_requests.ts
// Remove later in Prisma Studio (table Requests), or with a deleteMany script.
import { prisma } from "../prisma/prisma.js";
import type { BloodType, Urgency } from "../generated/prisma/client.js";

// days from now → a Date (used for "needed by")
const inDays = (days: number, hour: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date;
};

const sampleRequests: {
  patient_name: string;
  blood_type: BloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  urgency: Urgency;
  needed_by_date: Date;
}[] = [
  { patient_name: "Oliver Reed", blood_type: "A_P", city: "Beirut", hospital_name: "American University of Beirut Medical Center", units_needed: 4, urgency: "critical", needed_by_date: inDays(1, 18) },
  { patient_name: "Grace Wilson", blood_type: "A_P", city: "Beirut", hospital_name: "Hotel-Dieu de France", units_needed: 3, urgency: "high", needed_by_date: inDays(2, 12) },
  { patient_name: "Ethan James", blood_type: "O_N", city: "Beirut", hospital_name: "Rafik Hariri University Hospital", units_needed: 6, urgency: "critical", needed_by_date: inDays(1, 12) },
  { patient_name: "Noah Clarke", blood_type: "A_P", city: "Saida", hospital_name: "Hammoud Hospital", units_needed: 2, urgency: "standard", needed_by_date: inDays(3, 16) },
  { patient_name: "Ava Martin", blood_type: "B_P", city: "Tripoli", hospital_name: "Nini Hospital", units_needed: 2, urgency: "high", needed_by_date: inDays(2, 15) },
  { patient_name: "Isla Ahmed", blood_type: "A_P", city: "Beirut", hospital_name: "Clemenceau Medical Center", units_needed: 2, urgency: "high", needed_by_date: inDays(2, 9) },
];

const seedRequests = async () => {
  // requests must belong to an admin: use the first one
  const admin = await prisma.admin.findFirst({ orderBy: { id: "asc" } });
  if (!admin) {
    console.log("No admin found. Run create_first_admin.ts first.");
    return;
  }

  // don't add the samples twice
  const existing = await prisma.requests.count({
    where: { patient_name: { in: sampleRequests.map((r) => r.patient_name) } },
  });
  if (existing > 0) {
    console.log(`Sample requests already exist (${existing}). Nothing added.`);
    return;
  }

  const result = await prisma.requests.createMany({
    data: sampleRequests.map((request) => ({ ...request, admin_id: admin.id })),
  });

  console.log(`Added ${result.count} sample requests for admin ${admin.id}.`);
};

seedRequests()
  .catch((error) => console.error(error.message))
  .finally(() => prisma.$disconnect());
