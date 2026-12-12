import { prisma } from "../prisma/prisma.js";

await prisma.user.deleteMany({ where: { id: { in: [5, 7] } } }); // only some users
await prisma.user.deleteMany();                                   // every user