// Usage: node scripts/test-enquiry.mjs [baseUrl]
// Checks validation, honeypot and the 5-per-minute rate limit on /api/enquiry.
const base = process.argv[2] || "http://localhost:3000";
const url = `${base}/api/enquiry`;
const good = {
  name: "Test User", company: "Test Co", role: "Buyer", email: "test@example.com",
  phone: "+91 98765-43210", buyerType: "Other", cities: "", volume: "",
  need: "Automated test enquiry, please ignore.", consent: true, website: "",
};
const post = (body, ip) =>
  fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body) });

let fail = 0;
const check = (name, cond) => { console.log(`${cond ? "PASS" : "FAIL"}  ${name}`); if (!cond) fail++; };

const ip = () => `10.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.1`;
check("invalid payload returns 400", (await post({ name: "x" }, ip())).status === 400);
const hp = await post({ ...good, website: "http://spam.example" }, ip());
check("honeypot returns 200 ok without sending", hp.status === 200 && (await hp.json()).ok === true);
const codes2 = [];
const rlIp2 = ip();
for (let i = 0; i < 6; i++) codes2.push((await post(good, rlIp2)).status);
check(`rate limit: 6th request in a minute is 429 (got ${codes2.join(",")})`, codes2.slice(0, 5).every((c) => c === 200) && codes2[5] === 429);
process.exit(fail ? 1 : 0);
