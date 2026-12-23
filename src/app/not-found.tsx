import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell grid min-h-[70vh] place-content-center justify-items-center text-center">
      <h1 className="text-5xl">This page is not here</h1>
      <Link href="/" className="mt-8 rounded-full bg-sun px-6 py-3 font-semibold text-night">
        Go to the home page
      </Link>
    </div>
  );
}
