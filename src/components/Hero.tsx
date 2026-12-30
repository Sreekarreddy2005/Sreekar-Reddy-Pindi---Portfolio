import { FiArrowDown } from "react-icons/fi";
import { person } from "@/content/site";
import { HeroMotion } from "./HeroMotion";
import { TornEdge } from "./TornEdge";

/** Natural widths of the name in Syne 800 at 100px, so the lettering is never stretched. */
const wide = { text: "SREEKAR REDDY PINDI", width: 1939 };
const stacked = [
  { text: "SREEKAR", width: 818 },
  { text: "REDDY PINDI", width: 1091 },
];

const Line = ({ text, width, y }: { text: string; width: number; y: number }) => (
  <text x="0" y={y} textLength={width} lengthAdjust="spacingAndGlyphs">{text}</text>
);

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <HeroMotion />
      <div className="hero-glow" aria-hidden />
      <picture className="hero-portrait">
        {(["avif", "webp"] as const).map((type) => (
          <source key={`m-${type}`} media="(max-aspect-ratio: 1/1)" type={`image/${type}`}
            srcSet={`/portraits/hero-mobile-640.${type} 640w, /portraits/hero-mobile-940.${type} 940w`} sizes="125vw" />
        ))}
        {(["avif", "webp"] as const).map((type) => (
          <source key={type} type={`image/${type}`}
            srcSet={`/portraits/hero-960.${type} 960w, /portraits/hero-1536.${type} 1536w`} sizes="100vw" />
        ))}
        <img src="/portraits/hero-1536.jpg" width={1536} height={1024} fetchPriority="high"
          alt="Sreekar Reddy Pindi in right-facing profile, wearing glasses and a dark jacket, lit from behind against sage green." />
      </picture>
      <div className="hero-light" aria-hidden />

      <div className="hero-intro">
        <p className="hero-place"><span aria-hidden />Applied AI · {person.location}</p>
        <p className="hero-hello">Hi, I’m <em>{person.firstName}.</em></p>
        <p>{person.role}, turning business problems into working AI systems.</p>
      </div>

      <a className="hero-cue" href="#statement">
        <span>Explore solutions</span>
        <i aria-hidden><FiArrowDown /></i>
      </a>

      <h1 className="wordmark" id="hero-name">
        <span className="sr-only">{person.name}</span>
        <svg className="wordmark-wide" viewBox={`0 0 ${wide.width} 80`} aria-hidden focusable="false">
          <Line text={wide.text} width={wide.width} y={75} />
        </svg>
        <svg className="wordmark-stacked" viewBox={`0 0 ${stacked[1].width} 168`} aria-hidden focusable="false">
          <g transform={`translate(${(stacked[1].width - stacked[0].width) / 2} 0)`}>
            <Line {...stacked[0]} y={75} />
          </g>
          <Line {...stacked[1]} y={163} />
        </svg>
      </h1>
      <TornEdge className="hero-edge" />
    </section>
  );
}
