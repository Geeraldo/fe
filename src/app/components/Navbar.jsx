"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-center">

          {/* Logo */}
          <Link href="/" className="text-xl font-semibold text-gray-900">
            WWASTED
          </Link>
        </div>
      </div>



    </nav>
  );
}
