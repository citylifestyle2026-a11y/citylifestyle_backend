// Copies the Let's Run Contact Book into the City Lifestyle Contact Book.
//   npm run members:sync-lets-run
// Needs LETS_RUN_MONGO_URI in .env. Safe to run more than once.
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const { syncFromLetsRun } = require("../services/letsRunContactSync.service");

(async () => {
  await connectDB();
  const result = await syncFromLetsRun({ full: true });
  if (result.skipped) console.log("Skipped: LETS_RUN_MONGO_URI is not set in .env.");
  else console.log(`Let's Run synced: ${result.created} added, ${result.merged} merged (same number), ${result.detached} removed.`);
  await mongoose.disconnect();
  process.exit(0);
})().catch((error) => {
  console.error("Sync failed:", error.message);
  process.exit(1);
});
