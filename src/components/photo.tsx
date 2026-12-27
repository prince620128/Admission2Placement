/** Free photos from Unsplash, saved in public/photos. They show study life, never our own students or work. */
const photos = {
  classroom: "Students writing at their desks in a classroom",
  library: "A student with an open book in a library",
  office: "Colleagues around a table in a meeting",
  exam: "A student writing at a desk",
  laptop: "A student working on a laptop with books beside it",
  counselling: "Two people talking beside an open laptop",
  campus: "A tree-lined path on a university campus",
  students: "Students sitting outside a college building",
  circuit: "Hands wiring an electronic circuit",
  stethoscope: "A stethoscope on a blue table",
  "class-10": "A student in school uniform writing in a notebook",
  "class-12": "Students listening in a full classroom",
  bba: "A person writing on a board covered with planning notes",
  bca: "Program code on a laptop and two screens",
  bcom: "Hands using a calculator at a desk",
  ba: "A student reading beside library shelves",
  bsc: "A scientist using a pipette in a laboratory",
  mca: "A student sitting on steps with a laptop",
  ma: "Two open books and a pen on a table",
  mcom: "A calculator on printed charts beside a laptop",
  msc: "A chemist measuring a liquid in a laboratory",
  msw: "A community worker talking with a group of women in a village",
  mlis: "A long aisle between library shelves",
  btech: "Engineering students working at a bench in a workshop",
  mtech: "A student adjusting a machine in an engineering laboratory",
  "medical-pg": "Surgeons at work in an operating theatre",
};

export type PhotoId = keyof typeof photos;

/** Pass alt="" where the words beside the photo already say it. */
export function Photo({ id, sizes, className = "", first = false, alt = photos[id] }: { id: PhotoId; sizes: string; className?: string; first?: boolean; alt?: string }) {
  return (
    // The files are already sized and compressed, so a plain img is enough.
    <img
      src={`/photos/${id}-640.webp`}
      srcSet={`/photos/${id}-640.webp 640w, /photos/${id}-1280.webp 1280w`}
      sizes={sizes}
      width={1280}
      height={853}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
