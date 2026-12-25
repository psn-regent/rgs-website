import { vacancies } from "../src/lib/vacancies.ts";

if (!process.env.EMPSURE_FEED_TOKEN)
  throw Error("Configure the server-side job feed token first.");
const open = await vacancies();
if (!open)
  throw Error(
    "No valid EmpSure response. Check the endpoint, server token and publication contract.",
  );
console.log("Approved, open vacancies available to the RGS site", open.length);
