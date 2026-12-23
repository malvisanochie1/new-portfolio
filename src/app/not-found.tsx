import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="shell grid min-h-svh content-center gap-8 bg-white">
      <h1 className="max-w-[14ch] text-title">This page does not exist</h1>
      <p className="max-w-[44ch] text-lead text-quiet">
        The link may be old, or mistyped. All the projects are on the home page.
      </p>
      <Link href="/#work" className="button w-fit bg-ink text-white [--fill:#4c7dff]">
        See every project
      </Link>
    </main>
  );
}
