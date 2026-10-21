import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="relative min-h-full overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-10%] left-[15%] h-[500px] w-[500px] rounded-full bg-violet-bright/10 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] h-[450px] w-[450px] rounded-full bg-cyan/10 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-dots" />
      </div>
      <Navbar />
      <main className="relative z-10 w-full pt-20">
        <Hero />
      </main>
    </div>
  );
}
