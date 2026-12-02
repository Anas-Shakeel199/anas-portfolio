import { Hero } from "@/components/Hero";
import { ScrollCue } from "@/components/ScrollCue";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <ScrollCue />
    </main>
  );
}