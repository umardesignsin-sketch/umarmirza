import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Umar Mirza | Web Design, Development & Growth, India",
  alternates: {
    canonical: "https://umarmirza.vercel.app/",
  },
};

export default function Home() {
  return <HomePage />;
}
