import type { Metadata } from "next";
import { About } from "@/components/About";
import { Journey } from "@/components/Journey";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="flex-1 pt-10">
      <About />
      <Journey />
    </main>
  );
}