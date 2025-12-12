import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { USP } from "@/components/USP";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Categories />
      <USP />
      <Testimonials />
    </div>
  );
}
