import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Umar Mirza | Web Design, Development & Growth, India",
  alternates: {
    canonical: "https://umarmirza.vercel.app/",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        data-rankvyze="service_schema"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Web design, development, and growth",
            description:
              "Umar Mirza helps businesses and individuals bring their ideas to life on the internet through web design, development, and growth.",
            url: "https://umarmirza.vercel.app/",
          }),
        }}
      />
      <HomePage />
    </>
  );
}
