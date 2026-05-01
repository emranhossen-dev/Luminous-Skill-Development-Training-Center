import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import LearningOutcomes from "@/components/LearningOutcomes";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import CourseCategories from "@/components/CourseCategories";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <CourseCategories />
        <Features />
        <LearningOutcomes />
        <Projects />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
