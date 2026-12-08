export const universityInformation = [
  { topic: "attendance", information: "Students must maintain a minimum attendance of 75%." },
  { topic: "examination", information: "End-term examinations begin on December 15." },
  { topic: "fees", information: "The semester fee payment deadline is December 5." },
  { topic: "library", information: "The library is open from 8 AM to 10 PM." },
  { topic: "assignments", information: "Late submissions carry a penalty of 10% per day." },
  { topic: "scholarship", information: "Students with a CGPA above 9 are eligible to apply for a merit scholarship." },
];

// Plain JS lookup (tested without AI first).
export function lookupUniversityInfo(topic) {
  const t = String(topic ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!t) return { found: false, message: "No topic given." };
  const aliases = { exam: "examination", exams: "examination", fee: "fees", assignment: "assignments", scholarships: "scholarship", "library hours": "library" };
  const key = aliases[t] ?? t;
  const hit = universityInformation.find((r) => r.topic === key || key.includes(r.topic) || r.topic.includes(key));
  return hit
    ? { found: true, topic: hit.topic, information: hit.information }
    : { found: false, message: `No information is available for "${topic}".` };
}
