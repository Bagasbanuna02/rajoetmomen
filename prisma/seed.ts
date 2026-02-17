// prisma/seed.ts

import { prisma } from "@/lib/prisma";

const ROLES = [
  { name: "Developer", slug: "developer" },
  { name: "Admin", slug: "admin" },
  { name: "User", slug: "user" },
];

const CATEGORIES = [
  { name: "Pernikahan", slug: "pernikahan" },
  { name: "Aqiqah", slug: "aqiqah" },
  { name: "Ulang Tahun", slug: "ulang-tahun" },
  { name: "Wisuda", slug: "wisuda" },
  { name: "Syukuran", slug: "syukuran" },
];

async function main() {
  console.log("🌱 Seeding Role...");
  console.log("🌱 Seeding Category...");

  for (const { name, slug } of ROLES) {
    await prisma.role.upsert({
      where: { slug }, // atau { name }, pilih salah satu unique field
      update: {},
      create: {
        name,
        slug,
      },
    });
  } 

  for (const { name, slug } of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug }, // atau { name }, pilih salah satu unique field
      update: {},
      create: {
        name,
        slug,
        description: `Template undangan untuk acara ${name.toLowerCase()}`,
      },
    });
  }

  console.log("✅ EventCategory seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
