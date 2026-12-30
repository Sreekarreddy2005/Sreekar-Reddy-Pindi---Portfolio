import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss an enterprise AI solution, a product collaboration or research with Sreekar Reddy Pindi.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <div className="contact-page"><Contact as="h1" /></div>;
}
