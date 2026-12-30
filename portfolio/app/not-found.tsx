import Link from "next/link";
import PageTop from "./components/PageTop";

export default function NotFound() {
  return (
    <main>
      <PageTop fabric="rose" title="Page not found" variant="message">
        <p className="page-intro">The page you were looking for is not available.</p>
        <Link className="link" href="/">
          Return Home
        </Link>
      </PageTop>
    </main>
  );
}
