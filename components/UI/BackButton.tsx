"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="fixed top-20 left-10 z-50 px-4 py-2 rounded-full bg-white/90 text-[rgba(61,77,201,0.95)] shadow-md hover:bg-white transition"
    >
      ← Back
    </button>
  );
}