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

export const statusInfo: Record<Status, { label: string; text: string }> = {
  received: { label: "Received", text: "We have your application. A counsellor will contact you." },
  counselling: { label: "Counselling", text: "We are comparing options with you." },
  documents: { label: "Documents", text: "We are checking your documents." },
  submitted: { label: "Submitted", text: "Your form is with the board, university or counselling authority." },
  confirmed: { label: "Confirmed", text: "The board, university or authority has confirmed your admission." },
  on_hold: { label: "On hold", text: "We are waiting for something. See the latest note." },
  closed: { label: "Closed", text: "This application is closed." },
};

/** The normal order. "On hold" and "closed" sit outside it. */
export const journey: Status[] = ["received", "counselling", "documents", "submitted", "confirmed"];
