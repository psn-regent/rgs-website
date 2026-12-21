import { readEmpSure } from "../src/lib/vacancies.ts";

const url = process.env.EMPSURE_PUBLIC_JOBS_URL;
if (!url) throw Error("Configure EMPSURE_PUBLIC_JOBS_URL for this check.");
const open = await readEmpSure(url, process.env.EMPSURE_FEED_TOKEN);
if (!open)
  throw Error(
    "No valid EmpSure response. Check the endpoint, server token and publication contract.",
  );
console.log("Approved, open vacancies available to the RGS site", open.length);
