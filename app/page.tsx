import Link from "next/link";

export default function HomePage() {
  return (
    <main className="h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Welcome to School Portal</h1>
      <Link href="/admin" className="text-blue-600 hover:underline">
        Go to Admin Dashboard →
      </Link>
    </main>
  );
}
