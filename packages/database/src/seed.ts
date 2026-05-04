import { prisma } from "./client";

async function main() {
  // Keep seed minimal for now. Extend with default admin and accounting config.
  console.log("Seed placeholder - no records inserted yet.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
