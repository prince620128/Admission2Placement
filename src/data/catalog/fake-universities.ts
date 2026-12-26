/** UGC's state-wise list as on February 2026. Copy names exactly, and update the date when UGC does. */
export const fakeSource = {
  asOn: "February 2026",
  page: "https://www.ugc.gov.in/universitydetails/Fakeuniversity",
  pdf: "https://www.ugc.gov.in/pdfnews/8778739_LIST-OF-FAKE-UNIVERSITIES-AS-ON-10-08-1994-TO-TILL-DATE-ENGLISH.pdf",
};

export const fakeUniversities: { state: string; names: string[] }[] = [
  { state: "Delhi", names: [
    "Commercial University Ltd., Daryaganj", "United Nations University", "Vocational University",
    "ADR-Centric Juridical University, Rajendra Place", "Indian Institution of Science and Engineering",
    "Viswakarma Open University for Self-employment, Sanjay Enclave", "Adhyatmik Vishwavidyalaya (Spiritual University), Rohini",
    "All India Institute of Public & Physical Health Sciences (AIIPPHS), Alipur", "World Peace of United Nations University (WPUNU), Pitampura",
    "Institute of Management and Engineering, Kotla Mubarakpur", "Mountain Institute of Management & Technology, Nehru Place",
    "National Institute of Management Solution, Janakpuri",
  ] },
  { state: "Uttar Pradesh", names: [
    "Gandhi Hindi Vidyapith, Prayag, Allahabad", "Netaji Subhash Chandra Bose University (Open University), Aligarh",
    "Bhartiya Shiksha Parishad, Lucknow", "Mahamaya Technical University, Noida",
  ] },
  { state: "Andhra Pradesh", names: ["Christ New Testament Deemed University, Guntur", "Bible Open University of India, Visakhapatnam"] },
  { state: "Karnataka", names: ["Sarva Bharatiya Shiksha Peeth, Tumkur", "Global Human Peace University, Bengaluru"] },
  { state: "Kerala", names: ["St. John's University, Kishanattam", "International Islamic University of Prophetic Medicine (IIUPM), Kozhikode"] },
  { state: "Maharashtra", names: ["Raja Arabic University, Nagpur", "National Backward Krushi Vidyapeeth, Solapur"] },
  { state: "Puducherry", names: ["Sree Bodhi Academy of Higher Education", "Usha Latchumanan College of Education"] },
  { state: "West Bengal", names: ["Indian Institute of Alternative Medicine, Kolkata", "Institute of Alternative Medicine and Research, Kolkata"] },
  { state: "Arunachal Pradesh", names: ["Indian Institute of Alternative Medicine"] },
  { state: "Haryana", names: ["Magic & Art University, Faridabad"] },
  { state: "Jharkhand", names: ["Daksha University (Vocational and Life Skill Education), Ranchi"] },
  { state: "Rajasthan", names: ["Rajeev Gandhi Institute of Technology & Management, Bhiwadi, Alwar"] },
];
