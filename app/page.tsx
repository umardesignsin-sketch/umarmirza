import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Umar Mirza | Web Design, Development & Growth, India",
};

export default function Home() {
  return <HomePage />;
}
