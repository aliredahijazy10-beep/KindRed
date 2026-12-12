import { prisma } from "../prisma/prisma.js";
import BcryptUtils from "../utils/bcrypt_utils.js";

const createFirstAdmin = async () => {
  const password_hash = await BcryptUtils.hashPassword("TempPass123!"); // temporary password

  const admin = await prisma.user.create({
    data: {
      full_name: "Ali Reda Hijazi",
      email: "ali.reda.hijazy.10@gmail.com",
      phone_nb: "71211316",
      password_hash,
      role: "admin",
      admin: {
        create: {
          organization: "Kindred Lebanon",
          position: "Clinical coordinator",
          work_city: "Lebanon",
          // must_change_password is true by default
        },
      },
    },
  });

  console.log(`Created admin ${admin.id}: ${admin.full_name}`);
};

createFirstAdmin()
  .catch((error) => console.error(error.message))
  .finally(() => prisma.$disconnect());