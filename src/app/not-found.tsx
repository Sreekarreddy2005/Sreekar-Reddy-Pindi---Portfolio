import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-head wrap">
      <h1>This page <em>isn’t here.</em></h1>
      <div className="lede">
        <p>The address may have changed. Start from the home page or look through the solutions.</p>
        <div className="actions"><Link className="button" href="/">Go to home</Link><Link className="button button-light" href="/solutions/">See solutions</Link></div>
      </div>
    </div>
  );
}
