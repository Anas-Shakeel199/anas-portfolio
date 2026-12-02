import type { Metadata } from "next";
import { Services } from "@/components/Services";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <main className="flex-1 pt-10">
      <Services />
    </main>
  );
}