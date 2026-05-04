import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Notice the /> at the end of every component tag */}
      <Navbar /> 
      <Hero />
      <About />
      <Skills />
      
      {/* The sections below will be added next */}
      {/* <Projects /> */}
      {/* <GithubStats /> */}
    </main>
  );
}