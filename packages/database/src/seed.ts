import { prisma } from "./client";
import { hash } from "bcryptjs";

async function main() {
  const adminEmail = "admin@fumma.local";
  const financeEmail = "finance@fumma.local";
  const memberEmail = "member@fumma.local";
  const passwordHash = await hash("ChangeMe123!", 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN", passwordHash },
    create: { email: adminEmail, role: "ADMIN", passwordHash }
  });

  await prisma.user.upsert({
    where: { email: financeEmail },
    update: { role: "FINANCE_OFFICER", passwordHash },
    create: { email: financeEmail, role: "FINANCE_OFFICER", passwordHash }
  });

  await prisma.user.upsert({
    where: { email: memberEmail },
    update: { role: "MEMBER", passwordHash },
    create: { email: memberEmail, role: "MEMBER", passwordHash }
  });

  console.log("Seeded demo users:");
  console.log(`- ${adminEmail} / ChangeMe123! (ADMIN)`);
  console.log(`- ${financeEmail} / ChangeMe123! (FINANCE_OFFICER)`);
  console.log(`- ${memberEmail} / ChangeMe123! (MEMBER)`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
