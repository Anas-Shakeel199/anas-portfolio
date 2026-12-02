import type { Metadata } from "next";
import { TechStack } from "@/components/TechStack";

export const metadata: Metadata = { title: "Tech Stack" };

export default function StackPage() {
  return (
    <main className="flex-1 pt-10">
      <TechStack />
    </main>
  );
}