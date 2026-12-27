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
};

export type PhotoId = keyof typeof photos;

export function Photo({ id, sizes, className = "", first = false }: { id: PhotoId; sizes: string; className?: string; first?: boolean }) {
  return (
    // The files are already sized and compressed, so a plain img is enough.
    <img
      src={`/photos/${id}-640.webp`}
      srcSet={`/photos/${id}-640.webp 640w, /photos/${id}-1280.webp 1280w`}
      sizes={sizes}
      width={1280}
      height={853}
      alt={photos[id]}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
