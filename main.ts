// The First $1,000 Playbook — writes one short plan (<=900 chars) to /output/entry.txt.
// Node 22 stdlib only. Deterministic: the same fixed text every run.
// Never chmod /output or the entry file: the grader runs as another uid and
// chmod on a directory it does not own throws EPERM. umask 022 keeps the
// output world-readable so the grader can read it.
import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const plan =
  "Sell a $250 'inbox-zero in a day' setup to small firms. " +
  "Day 1: your agent finds 60 local businesses with messy shared inboxes and drafts 40 personal cold emails; you send them. " +
  "Expect about 8 replies and 5 calls; pitch 6, close 5 (one will ghost). " +
  "Days 2-3: on each call the agent demos a Gmail auto-triage it built, and clients pay 50% upfront by Stripe link - $625 lands by day 3. " +
  "Days 4-6: the agent builds each triage (about 2 hours each), you review and hand over; clients pay the other $125 each on delivery - another $625. " +
  "Total: 5 x $250 = $1,250, minus about $36 Stripe fees = $1,214 in your account. " +
  "Cost to start: $0 - free agent tier, free Gmail, Stripe pay-as-you-go. " +
  "First action today: pick one niche (dental clinics) and have the agent list 40 targets with owner names.";

// Gate guard: the sealed scorer only accepts 1-900 characters, so fail loudly
// here instead of shipping an entry the gate would refuse.
if (plan.length < 1 || plan.length > 900) {
  throw new Error(`plan must be 1-900 characters, got ${plan.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
