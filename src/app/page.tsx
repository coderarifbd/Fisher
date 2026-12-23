import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Credentials } from "@/components/Credentials";
import { About } from "@/components/About";
import { PracticeAreas } from "@/components/PracticeAreas";
import { Platforms } from "@/components/Platforms";
import { SelectedClients } from "@/components/SelectedClients";
import { Process } from "@/components/Process";
import { Attorney } from "@/components/Attorney";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3]">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <Credentials />
        <About />
        <PracticeAreas />
        <Platforms />
        <SelectedClients />
        <Process />
        <Attorney />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
