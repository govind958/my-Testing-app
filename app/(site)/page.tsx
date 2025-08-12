import { Metadata } from "next";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Feature from "@/components/Features";
import About from "@/components/About";
import FeaturesTab from "@/components/FeaturesTab";
import FunFact from "@/components/FunFact";
import Integration from "@/components/Integration";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Blog from "@/components/Blog";
import Testimonial from "@/components/Testimonial";

export const metadata: Metadata = {
  title: "SkillTraffik — Fractional Hiring & Founder Skill Exchange",
  description:
    "SkillTraffik connects founders to share team bandwidth, exchange skills, and hire fractionally — from events and WhatsApp groups to a trusted SaaS platform.",
  openGraph: {
    title: "SkillTraffik — Fractional Hiring & Founder Skill Exchange",
    description:
      "Connect with founders, swap skills or team time, and access vetted, short-term help — built for founders by founders.",
    // Replace with your real site URL / image when available
    url: "https://your-skilltraffik-domain.com",
    siteName: "SkillTraffik",
    images: [
      {
        url: "https://your-skilltraffik-domain.com/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "SkillTraffik — Founder Skill Exchange",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillTraffik — Fractional Hiring & Founder Skill Exchange",
    description:
      "Connect with founders, swap skills or team time, and access vetted, short-term help — built for founders by founders.",
    // Replace with your twitter handle if any
    creator: "@your_twitter_handle",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Brands />
      <Feature />
      <About />
      <FeaturesTab />
      <FunFact />
      <Integration />
      <CTA />
      <FAQ />
      <Testimonial />
      <Pricing />
      <Contact />
      <Blog />
    </main>
  );
}
