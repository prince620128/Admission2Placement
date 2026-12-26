import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap py-24">
      <h1 className="text-3xl">This page does not exist</h1>
      <p className="mt-4">The link may be old or mistyped.</p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
        <Link href="/track" className="btn-quiet">
          Check status
        </Link>
      </p>
    </main>
  );
}
