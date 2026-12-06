import { db } from "../lib/db";
import { societies, metrics, siteSettings } from "../lib/db/schema";
import { auth } from "../lib/auth";

async function main() {
  // society
  const existingSoc = await db.select().from(societies);
  if (existingSoc.length === 0) {
    await db.insert(societies).values({
      name: "Shafi Villas",
      slug: "shafi-villas",
      city: "Faisalabad",
      description: "A developing residential society in Faisalabad with 3 to 10 marla plots.",
      isActive: true,
      sortOrder: 0,
    });
    console.log("society seeded");
  }

  const existingMetrics = await db.select().from(metrics);
  if (existingMetrics.length === 0) {
    await db.insert(metrics).values([
      { label: "society active", value: "1", sortOrder: 0, isActive: true },
      { label: "plots available", value: "0", sortOrder: 1, isActive: true },
      { label: "years in business", value: "8", sortOrder: 2, isActive: true },
      { label: "families served", value: "150", suffix: "+", sortOrder: 3, isActive: true },
    ]);
    console.log("metrics seeded");
  }

  const existingSettings = await db.select().from(siteSettings);
  if (existingSettings.length === 0) {
    await db.insert(siteSettings).values({});
    console.log("settings seeded");
  }

  // admin user
  try {
    await auth.api.signUpEmail({
      body: { name: "ALDUA Admin", email: "admin@aldua.com", password: "Admin@12345" },
    });
    console.log("admin user created: admin@aldua.com / Admin@12345");
  } catch (e: any) {
    console.log("admin user may already exist:", e?.message ?? e);
  }

  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});