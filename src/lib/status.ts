export const statuses = [
  "received",
  "counselling",
  "documents",
  "submitted",
  "confirmed",
  "on_hold",
  "closed",
] as const;

export type Status = (typeof statuses)[number];

export const statusInfo: Record<Status, { label: string; hi: string; text: string }> = {
  received: { label: "Received", hi: "आवेदन मिला", text: "We have your application. A counsellor will contact you." },
  counselling: { label: "Counselling", hi: "काउंसलिंग", text: "We are comparing options with you." },
  documents: { label: "Documents", hi: "दस्तावेज़", text: "We are checking your documents." },
  submitted: { label: "Submitted", hi: "फ़ॉर्म जमा", text: "Your form is with the board, university or counselling authority." },
  confirmed: { label: "Confirmed", hi: "प्रवेश पक्का", text: "The board, university or authority has confirmed your admission." },
  on_hold: { label: "On hold", hi: "रुका हुआ", text: "We are waiting for something. See the latest note." },
  closed: { label: "Closed", hi: "बंद", text: "This application is closed." },
};

/** The normal order. "On hold" and "closed" sit outside it. */
export const journey: Status[] = ["received", "counselling", "documents", "submitted", "confirmed"];
