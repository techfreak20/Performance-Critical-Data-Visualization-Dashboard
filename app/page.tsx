// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Performance Dashboard</h1>
      <p className="text-gray-700 mb-6">Welcome! Click below to open the real-time dashboard.</p>
      <Link
        href="/dashboard"
        className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
