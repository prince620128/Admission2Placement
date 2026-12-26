/** Everything about the business lives here. Empty values are hidden on the website. */
export const site = {
  name: "Admission2Placement",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "See every recognised admission route from Class 10 to MBA, apply online, and check your application status with a number.",
  phones: ["6201285859", "7004054302"],
  whatsapp: "6201285859",
  email: "info@admission2placement.com",
  /** Registered business name, for the footer and legal pages. */
  legalName: "",
  /** Office address, one line. */
  address: "",
  /** GST or company registration number. */
  registration: "",
};

export function formatPhone(phone: string) {
  return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/91${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
