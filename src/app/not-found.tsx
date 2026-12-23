import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="shell grid min-h-[80svh] content-center gap-6 py-32">
      <h1 className="max-w-[14ch] text-[clamp(2.75rem,8vw,6.5rem)]">This page does not exist</h1>
      <p className="max-w-[44ch] text-lg text-slate">
        The link may be old, or mistyped. All the projects are on the home page.
      </p>
      <Link href="/#work" className="button button-solid w-fit">
        See every project
      </Link>
    </main>
  );
}
