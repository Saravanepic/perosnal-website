"use client";
import About from "@/components/About";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import Service from "@/components/Service";
import TestimonialSlider from "@/components/TestimonialSlider";
import NikolasLayout from "@/layouts/NikolasLayout";

const page = () => {
  return (
    <NikolasLayout onepage>
      {/* Hero */}
      <Hero />
      {/* /Hero */}
      {/* About */}
      <About />
      {/* /About */}
      {/* Service */}
      <Service />
      {/* /Service */}
      {/* Portfolio */}
      <Portfolio />
      {/* /Portfolio */}
      {/* Testimonials */}
      <TestimonialSlider />
      {/* /Testimonials */}
      {/* Partners */}
      <Partners />
      {/* /Partners */}
      {/* Pricing */}
      <Pricing />
      {/* /Pricing */}
    </NikolasLayout>
  );
};
export default page;
