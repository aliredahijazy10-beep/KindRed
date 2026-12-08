import { prisma } from "../prisma/prisma.js";

const listUsers = async () => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      full_name: true,
      email: true,
      phone_nb: true,
      role: true,
      created_at: true,
      donor: {
        select: { city: true, blood_type: true },
      },
    },
    orderBy: { id: "asc" },
  });

  console.table(
    users.map((user) => ({
      id: user.id,
      name: user.full_name,
      email: user.email,
      phone: user.phone_nb,
      role: user.role,
      city: user.donor?.city ?? "-",
      blood: user.donor?.blood_type ?? "-",
      created: user.created_at.toLocaleString(),
    })),
  );

  console.log(`Total users: ${users.length}`);
};

listUsers()
  .catch((error) => console.error(error))
  .finally(() => prisma.$disconnect()); // close the database connection so the script ends