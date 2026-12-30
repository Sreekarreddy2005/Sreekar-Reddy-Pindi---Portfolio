import { FaGithub, FaLinkedinIn, FaMedium } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { links, person } from "@/content/site";
import { orcid } from "@/content/research";

/** The official ORCID iD symbol (public/orcid.svg), used unaltered. */
export const OrcidMark = ({ size = 18 }: { size?: number }) => (
  <img className="orcid-mark" src="/orcid.svg" alt="" width={size} height={size} />
);

export const profiles = [
  { href: links.github, label: "GitHub profile", icon: <FaGithub aria-hidden /> },
  { href: links.linkedin, label: "LinkedIn profile", icon: <FaLinkedinIn aria-hidden /> },
  { href: links.medium, label: "Medium profile", icon: <FaMedium aria-hidden /> },
  { href: orcid.url, label: "View ORCID profile", icon: <OrcidMark /> },
  { href: `mailto:${person.email}`, label: "Email me", icon: <FiMail aria-hidden /> },
];

export function IconLink({ href, label, children, className = "" }: { href: string; label: string; children: React.ReactNode; className?: string }) {
  const external = href.startsWith("http");
  return (
    <a className={`round tip ${className}`} href={href} aria-label={label} data-tip={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

export function ProfileLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`icon-row ${className}`}>
      {profiles.map((p) => <IconLink key={p.href} href={p.href} label={p.label}>{p.icon}</IconLink>)}
    </div>
  );
}
