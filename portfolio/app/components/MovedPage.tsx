import Link from "next/link";
import PageTop from "./PageTop";

// GitHub Pages cannot send server redirects, so moved pages use a meta refresh.
export default function MovedPage({ href }: { href: string }) {
  return (
    <main>
      <meta content={`0; url=${href}`} httpEquiv="refresh" />
      <PageTop fabric="rose" title="This page has moved" variant="message">
        <p className="page-intro">My projects now live together on the Work page.</p>
        <Link className="link" href={href}>
          View My Work
        </Link>
      </PageTop>
    </main>
  );
}
