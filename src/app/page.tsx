import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import CoreServices from "@/components/CoreServices";

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://tewandcompany.com/#webpage",
  "url": "https://tewandcompany.com/",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", "h2"],
  },
};

export default function Home() {
  return (
    <>
      {/* ── Speakable Schema ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <Hero />
      <WhyChooseUs />
      <CoreServices />
    </>
  );
}
