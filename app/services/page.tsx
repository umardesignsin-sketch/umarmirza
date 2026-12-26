import type { Metadata } from "next";
import Link from "next/link";

const description =
  "Web design, development and growth by Umar Mirza, for businesses and individuals. Framer sites, custom development and Meta ads.";

export const metadata: Metadata = {
  title: "Services | Umar Mirza",
  description,
  alternates: { canonical: "https://umarmirza.vercel.app/services" },
  openGraph: { title: "Services | Umar Mirza", description, url: "https://umarmirza.vercel.app/services" },
};

const services = [
  {
    name: "Web design",
    text: "Websites for businesses and individuals who want to bring an idea online. I work in Framer, where I'm a Framer expert.",
  },
  {
    name: "Web development",
    text: "Sites built in code when a design tool isn't enough. I also run framertonextjs.com, for moving Framer sites to Next.js.",
  },
  {
    name: "Growth",
    text: "Help getting people to the site. I've managed Meta ads for clients, run my own ecommerce brands and made content.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-full bg-white">
      <div className="mx-auto max-w-[560px] px-6 pb-16 pt-24 sm:pt-28">
        <h1 className="text-[15px] font-semibold tracking-[-0.01em] text-[#111]">
          Web design, development and growth
        </h1>
        <p className="mt-8 text-[15px] leading-[1.7] text-[#1a1a1a]">
          I&apos;m Umar Mirza. I help businesses and individuals bring their
          ideas to life on the internet. Here is what I can do for you.
        </p>
        <ul className="mt-10">
          {services.map((service) => (
            <li
              key={service.name}
              className="border-t border-[#ececec] py-[14px] last:border-b"
            >
              <h2 className="text-[14px] font-semibold text-[#111]">
                {service.name}
              </h2>
              <p className="mt-1 text-[14px] leading-[1.55] text-[#1a1a1a]">
                {service.text}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[15px] leading-[1.7] text-[#1a1a1a]">
          Tell me what you need by{" "}
          <a
            href="mailto:marketingwithumar1@gmail.com"
            className="underline underline-offset-4"
          >
            email
          </a>
          .
        </p>
        <Link
          href="/"
          className="mt-12 inline-block text-sm text-[#111] hover:underline"
        >
          ← Back
        </Link>
      </div>
    </main>
  );
}
