"use client";
import { FileSearchIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const page = () => {
  return (
    <div className="min-h-screen max-w-xl mx-auto flex justify-center items-center">
      <div className="flex justify-center items-center gap-3 flex-col">
      <FileSearchIcon size={39} className="bg-amber-300"/>
      <h2 className="sm:text-xl md:text-5xl text-amber-300">404 page not found</h2>

      <Link href="/" className="text-amber-50 hover:text-amber-300 underline">
        kembali
      </Link>
      </div>
    </div>
  );
};

export default page;
