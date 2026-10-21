import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center p-4 text-center">
      <h2 className="text-3xl font-bold mb-2">404 - Not Found</h2>
      <p className="text-[#A3A3A3] mb-6">Could not find requested resource</p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-full bg-[#22C55E] text-[#111111] font-semibold text-sm hover:bg-[#16A34A] transition-all"
      >
        Return Home
      </Link>
    </div>
  );
}

