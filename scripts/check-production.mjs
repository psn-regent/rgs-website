import assert from "node:assert/strict";

const [, , origin, revision] = process.argv;
assert.equal(new URL(origin).protocol, "https:");
assert.match(revision, /^[0-9a-f]{40}$/);

const routes = [
  ["/", "Regent Global Services"],
  ["/services", "Student management systems"],
  ["/services/admissions-support", "Admissions support"],
  ["/insights", "Insights"],
  ["/careers", "Open roles"],
  ["/contact", "hello@rgsin.com"],
  ["/services/data-management", "Data management"],
  ["/services/customer-support", "Customer"],
  ["/team", "Chief Executive Officer"],
  ["/sustainability", "Sustainability"],
  ["/products/empsure", "EmpSure"],
  ["/services/business-process-outsourcing", "Business process outsourcing"],
  ["/sitemap.xml", "/services/managed-it"],
];

async function check([path, expected]) {
  const response = await fetch(new URL(path, origin), {
    signal: AbortSignal.timeout(20000),
    headers: { "cache-control": "no-cache" },
  });
  assert.equal(response.status, 200, path);
  assert.equal(response.headers.get("x-rgs-revision"), revision, path + " revision");
  assert.ok((await response.text()).includes(expected), path + " content");
  console.log("Verified", path);
}

for (let attempt = 1; attempt <= 4; attempt++) {
  try {
    await Promise.all(routes.map(check));
    break;
  } catch (error) {
    if (attempt === 4) throw error;
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
