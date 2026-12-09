import { mkdirSync, writeFileSync } from "node:fs";

// One fixed plan, no randomness or network: every run writes the same text.
const playbook =
  "Day 1: pick one job — a missed-call reply agent for local tradespeople (plumbers, roofers, electricians). " +
  "Your AI agent pulls 150 firms from Google Maps, reads each website, and drafts a short personal email: " +
  "'I built a reply agent that answers missed calls in under a minute and books quotes while you work.' " +
  "Day 2-3: send 50 emails a day from free Gmail, using about $20 of AI credit. Offer a 15-minute demo built from the firm's own FAQs. " +
  "Price: $250 setup per firm, half paid upfront by card or bank transfer before you build anything. " +
  "Day 4-6: the agent builds each reply agent from the firm's services, prices and opening hours; you test it with three fake missed calls first. " +
  "Close 4 firms: 4 x $250 = $1,000. Day 7: the money lands — $500 in upfront deposits plus $500 on delivery, minus about $20 in AI costs. " +
  "Start today: list 20 firms and write the first email.";

if (playbook.length > 900) {
  throw new Error(`Playbook is ${playbook.length} characters, over the 900 limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", playbook, "utf8");
console.log(`Wrote ${playbook.length} characters to /output/entry.txt`);
