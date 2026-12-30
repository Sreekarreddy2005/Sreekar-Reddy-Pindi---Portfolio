import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Describe one workflow, what happens today and what you would like to improve.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <div className="contact-page"><Contact as="h1" /></div>;
}
